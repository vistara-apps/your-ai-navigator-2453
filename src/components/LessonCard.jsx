import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Progress } from './ui/Progress';
import { CheckCircle, Clock, Play } from 'lucide-react';
import { cn } from '../lib/utils';

export function LessonCard({ 
  lesson, 
  variant = 'preview', 
  onClick,
  className 
}) {
  const isCompleted = variant === 'completed';

  return (
    <Card 
      className={cn(
        'cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02]',
        isCompleted && 'bg-green-50 border-green-200',
        className
      )}
      onClick={onClick}
    >
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant={lesson.difficulty === 'beginner' ? 'success' : lesson.difficulty === 'intermediate' ? 'warning' : 'destructive'}>
                {lesson.difficulty}
              </Badge>
              {isCompleted && <CheckCircle className="h-4 w-4 text-green-600" />}
            </div>
            <CardTitle className="text-lg">{lesson.title}</CardTitle>
            <CardDescription className="mt-1">
              {lesson.description}
            </CardDescription>
          </div>
          <div className="ml-4">
            {lesson.image ? (
              <img 
                src={lesson.image} 
                alt={lesson.title}
                className="h-12 w-12 rounded-lg object-cover"
              />
            ) : (
              <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              <span>{lesson.duration || '5 min'}</span>
            </div>
            <span>{lesson.points || 100} points</span>
          </div>

          {lesson.progress !== undefined && (
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Progress</span>
                <span>{lesson.progress}%</span>
              </div>
              <Progress value={lesson.progress} />
            </div>
          )}

          <Button 
            className="w-full" 
            variant={isCompleted ? 'outline' : 'primary'}
          >
            <Play className="h-4 w-4 mr-2" />
            {isCompleted ? 'Review' : 'Start Lesson'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}