import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { step, issue } = await request.json();

    if (!step || !issue) {
      return NextResponse.json(
        { error: 'Step and issue are required' },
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

    console.log('🔄 Adapting step for issue:', issue);

    // Determine adaptation instructions based on the issue
    const adaptationInstructions = {
      "I can't focus": `Make this step MUCH shorter and simpler. Reduce duration to 5 minutes. Give only ONE very clear, concrete action that takes 5 minutes. Remove all details except the essential action. Make it laser-focused.`,
      
      "This feels too big": `Break this step into 2-3 much smaller mini-steps. Show ONLY the first mini-step. Each mini-step should take 5-10 minutes. Make them very concrete and actionable.`,
      
      "I don't understand": `Explain this step in simpler language that a beginner can understand. Include:
1. A concrete example of what to do
2. Exactly what to do FIRST (be very specific)
3. Why this matters
Keep duration at 10-15 minutes for clarity.`,
      
      "I'm overwhelmed": `Simplify dramatically. Remove ALL unnecessary information. Show ONLY one tiny, manageable action. Reduce duration to 5 minutes. Make it feel easy and achievable.`,
      
      "I don't know what to do next": `Give a very specific next action. Include:
1. Exact first step to take
2. Clear instructions with no ambiguity
3. Where to start (file, page, tool, etc.)
Keep it 10 minutes focused on just getting started.`,
      
      "I need a break": `Suggest a 5-10 minute break. Then provide a very simple "resume" action for when they're ready. Keep the suggestion encouraging but brief.`
    };

    const instruction = adaptationInstructions[issue as keyof typeof adaptationInstructions] || 'Simplify this step.';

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
            content: `You are a supportive study assistant. The student is struggling with this step:

Current step:
- Title: ${step.title}
- Description: ${step.description}
- Duration: ${step.duration} minutes
- Difficulty: ${step.difficulty}

The student said: "${issue}"

Your task: ${instruction}

Return ONLY valid JSON (no other text, no markdown):
{
  "title": "new step title",
  "description": "simplified description with clear action",
  "duration": new_duration_in_minutes,
  "difficulty": "easy",
  "encouragement": "short encouraging message (one sentence)",
  "uiMessage": "brief explanation like 'We made this step smaller for you.' (one sentence)"
}

Be very concise. The description should be 1-2 sentences max with the exact action to take.`
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });

    console.log('📡 API Response Status:', response.status);

    if (!response.ok) {
      const errorData = await response.json();
      console.error('❌ Groq API error:', errorData);
      return NextResponse.json(
        { error: 'Failed to adapt step' },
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

    const adaptedStep = JSON.parse(jsonMatch[0]);
    console.log('✅ Step adapted successfully');

    return NextResponse.json(adaptedStep);
  } catch (error) {
    console.error('❌ Error in /api/adapt-step:', error);
    return NextResponse.json(
      { error: 'Failed to adapt step: ' + (error as Error).message },
      { status: 500 }
    );
  }
}