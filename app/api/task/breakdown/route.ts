import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { task } = await request.json();

    const apiKey = process.env.GEMINI_API_KEY;
    
    if (!apiKey) {
      console.error('GEMINI_API_KEY missing');
      return NextResponse.json(
        { error: 'API key not configured' },
        { status: 500 }
      );
    }

    console.log('Using API Key:', apiKey.substring(0, 20) + '...');

    const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=' + apiKey, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are a study planning assistant. Break down this task into 4-6 concrete steps.

Task: ${task}

Return ONLY a JSON object (no other text):
{
  "taskSummary": "brief summary of the task",
  "steps": [
    {
      "id": 1,
      "title": "step title",
      "description": "what to do exactly",
      "duration": 10,
      "difficulty": "easy"
    }
  ],
  "totalTime": 40,
  "encouragement": "positive message"
}`
          }]
        }]
      })
    });

    if (!response.ok) {
      const error = await response.text();
      console.error('Gemini API error:', error);
      return NextResponse.json(
        { error: 'Gemini API error' },
        { status: 500 }
      );
    }

    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    
    console.log('Gemini response:', text);

    // Parse JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return NextResponse.json(
        { error: 'Invalid response format from AI' },
        { status: 500 }
      );
    }

    const breakdown = JSON.parse(jsonMatch[0]);
    return NextResponse.json(breakdown);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate breakdown: ' + (error as Error).message },
      { status: 500 }
    );
  }
}