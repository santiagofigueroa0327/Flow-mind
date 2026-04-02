import { NextResponse } from 'next/server';
import anthropic from '@/lib/anthropic';

const DETECT_PROMPT = `You are a context classifier for a productivity app. The user operates multiple businesses:

- "viva": Viva Landscape & Design (landscaping company in Phoenix, AZ) — topics: landscaping, clients, crews, estimates, jobs, plants, irrigation, equipment
- "karatchash": KaratCash (gold buying/selling startup in Phoenix) — topics: gold, jewelry, pawn, buying, selling, precious metals, pricing
- "nubo": Nubo/OpenClaw (multi-agent AI system, 9 agents) — topics: AI, agents, prompts, models, API, coding, automation, OpenClaw
- "korflow": korFlow (software project) — topics: software dev, app features, product, design, engineering
- "personal": Personal — everything else: personal tasks, life admin, health, travel, random thoughts

Also classify the entry type:
- "task": Something that needs to be done (action item)
- "idea": A concept or creative thought
- "note": Information to remember
- "instruction": A directive for a system or person
- "reference": Data, links, or facts to store

Analyze the text and respond ONLY with valid JSON:
{"context": "viva|karatchash|nubo|korflow|personal", "entryType": "task|idea|note|instruction|reference", "confidence": 0.0-1.0}`;

export async function POST(request: Request) {
  try {
    const { text } = await request.json();

    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text is required' },
        { status: 400 }
      );
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      // Fallback when no API key configured
      return NextResponse.json({
        context: 'personal',
        entryType: 'note',
        confidence: 0.5,
      });
    }

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 100,
      messages: [
        {
          role: 'user',
          content: `${DETECT_PROMPT}\n\nText to classify: "${text}"`,
        },
      ],
    });

    const responseText = message.content[0].type === 'text' ? message.content[0].text : '';
    const result = JSON.parse(responseText);

    return NextResponse.json({
      context: result.context || 'personal',
      entryType: result.entryType || 'note',
      confidence: result.confidence || 0.5,
    });
  } catch (error) {
    console.error('Context detection error:', error);
    return NextResponse.json({
      context: 'personal',
      entryType: 'note',
      confidence: 0.5,
    });
  }
}
