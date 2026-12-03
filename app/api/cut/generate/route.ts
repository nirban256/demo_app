import { GoogleGenAI, Type } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return NextResponse.json(
      {
        error:
          'GEMINI_API_KEY is not configured. Add your key in the Settings > Secrets panel to assemble custom AI cuts.',
      },
      { status: 503 }
    );
  }

  let body: { prompt?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : '';
  if (!prompt) {
    return NextResponse.json(
      { error: 'Please describe your film or select a preset recipe first.' },
      { status: 400 }
    );
  }

  if (prompt.length > 600) {
    return NextResponse.json(
      { error: 'Prompt must be 600 characters or fewer.' },
      { status: 400 }
    );
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: `Create a concise, editable video timeline assembly plan for Cutline Studio based on this director brief: "${prompt}"`,
      config: {
        systemInstruction:
          'You are Cutline Studio, an editorial video director engine. Given a brief, assemble a tight 4-scene timeline with precise durations, an evocative one-line caption, audio tempo (BPM), aspect ratio, and an npx cutline CLI command.',
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: 'Short editorial film title (2-5 words).' },
            aspectRatio: { type: Type.STRING, description: 'e.g. 16:9, 9:16, or 1:1' },
            totalDuration: { type: Type.STRING, description: 'Formatted like 0:30 or 0:45' },
            bpm: { type: Type.INTEGER, description: 'Audio score tempo between 72 and 140' },
            audioCue: { type: Type.STRING, description: 'Short description of score/soundtrack' },
            cliCommand: {
              type: Type.STRING,
              description: 'Single-line npx cutline CLI command matching the brief',
            },
            scenes: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  index: { type: Type.STRING, description: '01, 02, 03, 04' },
                  label: { type: Type.STRING, description: 'Scene title (2-4 words)' },
                  duration: { type: Type.STRING, description: 'e.g. 4.2s' },
                  caption: { type: Type.STRING, description: 'Subtitle line for this scene' },
                  visualNote: {
                    type: Type.STRING,
                    description: 'Concise shot & motion direction (max 14 words)',
                  },
                },
              },
            },
          },
        },
      },
    });

    const raw = (response.text ?? '').trim();
    if (!raw) {
      return NextResponse.json(
        { error: 'The model returned an empty timeline response. Please try again.' },
        { status: 502 }
      );
    }

    const parsed = JSON.parse(raw);
    return NextResponse.json({ cut: parsed });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to generate cut plan.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
