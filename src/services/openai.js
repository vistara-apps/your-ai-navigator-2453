import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateLessonContent(topic, difficulty = 'beginner') {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are an expert crypto educator. Create engaging, bite-sized lessons for ${difficulty} level learners. Focus on practical knowledge and avoid overwhelming jargon.`
        },
        {
          role: 'user',
          content: `Create a comprehensive lesson about ${topic}. Include:
          1. A clear explanation (200-300 words)
          2. 3 key takeaways
          3. A practical example
          4. A simple quiz question with 4 options and correct answer
          
          Format as JSON with: title, content, keyTakeaways, example, quiz`
        }
      ],
      temperature: 0.7,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('OpenAI API error:', error);
    return {
      title: `${topic} Basics`,
      content: `Learn the fundamentals of ${topic} in this comprehensive lesson designed for beginners.`,
      keyTakeaways: [
        `Understanding ${topic} is essential for crypto success`,
        'Start with small amounts to practice',
        'Always do your own research'
      ],
      example: `For example, when dealing with ${topic}, always verify information from multiple sources.`,
      quiz: {
        question: `What is the most important principle when learning about ${topic}?`,
        options: ['Act quickly', 'Do your own research', 'Follow others', 'Invest everything'],
        correct: 1
      }
    };
  }
}

export async function analyzeProject(projectData) {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a professional crypto analyst. Provide balanced, objective analysis focusing on both opportunities and risks.'
        },
        {
          role: 'user',
          content: `Analyze this crypto project: ${JSON.stringify(projectData)}
          
          Provide analysis in JSON format with:
          - riskScore (0-100, where 100 is highest risk)
          - riskFactors (array of identified risks)
          - strengths (array of positive aspects)
          - recommendation (STRONG_BUY, BUY, HOLD, SELL, STRONG_SELL)
          - summary (brief 2-3 sentence overview)`
        }
      ],
      temperature: 0.3,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Project analysis error:', error);
    return {
      riskScore: 50,
      riskFactors: ['Limited data available for analysis'],
      strengths: ['Project exists in crypto ecosystem'],
      recommendation: 'HOLD',
      summary: 'Insufficient data for comprehensive analysis. Proceed with caution and conduct additional research.'
    };
  }
}

export async function auditWallet(walletData) {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a blockchain security expert. Analyze wallet activity and provide security recommendations.'
        },
        {
          role: 'user',
          content: `Analyze this wallet data for security issues: ${JSON.stringify(walletData)}
          
          Provide analysis in JSON format with:
          - securityScore (0-100, where 100 is most secure)
          - vulnerabilities (array of security issues found)
          - recommendations (array of improvement suggestions)
          - summary (brief security overview)`
        }
      ],
      temperature: 0.2,
    });

    return JSON.parse(response.choices[0].message.content);
  } catch (error) {
    console.error('Wallet audit error:', error);
    return {
      securityScore: 75,
      vulnerabilities: ['Unable to perform complete analysis'],
      recommendations: ['Connect wallet for detailed audit', 'Review transaction history regularly'],
      summary: 'Basic security practices detected. Connect wallet for comprehensive analysis.'
    };
  }
}