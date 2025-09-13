import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { Bot, User, Send, Loader2 } from 'lucide-react';
import { generateLessonContent } from '../services/openai';

export function AgentChat({ 
  variant = 'withTools',
  title = 'AI Learning Assistant',
  className 
}) {
  const [messages, setMessages] = React.useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI crypto learning assistant. Ask me anything about cryptocurrencies, blockchain, or request a custom lesson!',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const isCompact = variant === 'compact';

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Check if user is requesting a lesson
      if (input.toLowerCase().includes('lesson') || input.toLowerCase().includes('teach') || input.toLowerCase().includes('learn')) {
        const lessonContent = await generateLessonContent(input);
        const assistantMessage = {
          role: 'assistant',
          content: `I've created a custom lesson for you: "${lessonContent.title}"\n\n${lessonContent.content}\n\nKey Takeaways:\n${lessonContent.keyTakeaways.map((point, i) => `${i + 1}. ${point}`).join('\n')}`,
          timestamp: new Date(),
          type: 'lesson'
        };
        setMessages(prev => [...prev, assistantMessage]);
      } else {
        // Regular chat response
        const assistantMessage = {
          role: 'assistant',
          content: `I understand you're asking about "${input}". This is a great question! For detailed information about this topic, I recommend checking out our structured lessons, or feel free to ask for a specific lesson to be created.`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, assistantMessage]);
      }
    } catch (error) {
      const errorMessage = {
        role: 'assistant',
        content: 'I apologize, but I encountered an error. Please try asking your question again.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <Card className={className}>
      <CardHeader className={isCompact ? 'p-4 pb-2' : undefined}>
        <CardTitle className={`flex items-center gap-2 ${isCompact ? 'text-lg' : ''}`}>
          <Bot className="h-5 w-5" />
          {title}
        </CardTitle>
        {variant === 'withTools' && (
          <div className="flex gap-2 mt-2">
            <Badge variant="outline" className="text-xs">
              Lesson Generator
            </Badge>
            <Badge variant="outline" className="text-xs">
              Q&A Expert
            </Badge>
          </div>
        )}
      </CardHeader>

      <CardContent className={`space-y-4 ${isCompact ? 'p-4 pt-2' : ''}`}>
        {/* Messages */}
        <div className={`space-y-3 overflow-y-auto ${isCompact ? 'max-h-40' : 'max-h-80'}`}>
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex gap-2 max-w-[80%] ${message.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.role === 'user' 
                    ? 'bg-primary text-white' 
                    : 'bg-muted'
                }`}>
                  {message.role === 'user' ? (
                    <User className="h-4 w-4" />
                  ) : (
                    <Bot className="h-4 w-4" />
                  )}
                </div>
                <div className={`rounded-lg p-3 ${
                  message.role === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-muted'
                }`}>
                  <div className={`text-sm ${isCompact ? 'text-xs' : ''}`}>
                    {message.content}
                  </div>
                  {message.type === 'lesson' && (
                    <Badge variant="outline" className="mt-2 text-xs">
                      Custom Lesson
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                <Bot className="h-4 w-4" />
              </div>
              <div className="bg-muted rounded-lg p-3 flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span className="text-sm">Thinking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything about crypto..."
            disabled={isLoading}
            className={isCompact ? 'text-sm' : ''}
          />
          <Button
            onClick={handleSendMessage}
            disabled={isLoading || !input.trim()}
            size={isCompact ? 'sm' : 'default'}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}