import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { task } = await request.json();

    if (!task) {
      return NextResponse.json(
        { error: 'Task is required' },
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

    console.log('🔍 Calling Groq API for task:', task);

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'user',
            content: `You are a helpful study planning assistant. Break down this task into 4-6 concrete, actionable steps.

Task: "${task}"

Return ONLY valid JSON (no other text, no markdown, no code blocks):
{
  "taskSummary": "brief summary of the task",
  "steps": [
    {
      "id": 1,
      "title": "step title",
      "description": "what to do and why",
      "duration": 15,
      "difficulty": "easy"
    }
  ],
  "totalTime": 60,
  "encouragement": "positive motivational message"
}

Requirements:
- Create 4-6 steps
- Each step should be specific and achievable
- Include realistic time estimates (total 40-120 minutes)
- Vary difficulty: easy, medium, hard
- Make steps progressive and build on each other
- Be encouraging and supportive`
          }
        ],
        temperature: 0.7,
        max_tokens: 1000
      })
    });

    console.log('📡 API Response Status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Groq API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to generate breakdown' },
        { status: response.status }
      );
    }

    const data = await response.json();
    console.log('✅ Groq response received');

    // Extract text from Groq response
    const textContent = data.choices?.[0]?.message?.content;
    
    if (!textContent) {
      console.error('❌ No text content in response');
      return NextResponse.json(
        { error: 'Invalid response from AI' },
        { status: 500 }
      );
    }

    console.log('📝 Raw response:', textContent);

    // Parse JSON from response
    const jsonMatch = textContent.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error('❌ Could not extract JSON from response');
      return NextResponse.json(
        { error: 'Could not parse AI response' },
        { status: 500 }
      );
    }

    const breakdown = JSON.parse(jsonMatch[0]);
    console.log('✅ Breakdown parsed successfully');

    return NextResponse.json(breakdown);
  } catch (error) {
    console.error('❌ Error in /api/breakdown:', error);
    return NextResponse.json(
      { error: 'Failed to generate breakdown: ' + (error as Error).message },
      { status: 500 }
    );
  }
}