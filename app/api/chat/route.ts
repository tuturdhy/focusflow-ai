import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { question, step, taskContext, chatHistory } = await request.json();

    if (!question || !step) {
      return NextResponse.json(
        { error: 'Question and step are required' },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;
    
    if (!apiKey) {
      console.error('❌ GROQ_API_KEY missing');
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    console.log('💬 Chat question:', question);
    console.log('📚 Step context:', step.title);

    // Build conversation history for context
    const messages = [
      {
        role: 'system',
        content: `You are a supportive and patient tutoring AI assistant. You are helping a student with a learning task.

Current step the student is working on:
- Title: ${step.title}
- Description: ${step.description}
- Duration: ${step.duration} minutes
- Difficulty: ${step.difficulty}

Task context: ${taskContext || 'General learning'}

Your role:
1. Answer questions about the current step
2. Provide clear, concise explanations
3. Give concrete examples when helpful
4. Encourage the student
5. Ask clarifying questions if needed
6. Adapt to their learning style (they'll tell you)

Keep responses concise but helpful (2-3 sentences max, or more if they ask for examples).
Be encouraging and supportive. You're their tutor, not just an AI.`
      },
      ...chatHistory,
      {
        role: 'user',
        content: question
      }
    ];

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: messages,
        temperature: 0.7,
        max_tokens: 500
      })
    });

    console.log('📡 API Response Status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Groq API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to get response' },
        { status: response.status }
      );
    }

    const data = await response.json();
    console.log('✅ Groq response received');

    const answer = data.choices?.[0]?.message?.content;
    
    if (!answer) {
      console.error('❌ No content in response');
      return NextResponse.json(
        { error: 'Invalid response from AI' },
        { status: 500 }
      );
    }

    console.log('✅ Chat response ready');

    return NextResponse.json({
      answer: answer,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('❌ Error in /api/chat:', error);
    return NextResponse.json(
      { error: 'Failed to process chat: ' + (error as Error).message },
      { status: 500 }
    );
  }
}