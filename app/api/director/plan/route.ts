import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY is not configured. Please check Settings > Secrets.",
        },
        { status: 500 }
      );
    }

    const body = await req.json();
    const prompt = typeof body?.prompt === "string" ? body.prompt.trim() : "";
    const aspectRatio =
      typeof body?.aspectRatio === "string" ? body.aspectRatio.trim() : "16:9";

    if (!prompt) {
      return NextResponse.json(
        { error: "Please enter a video prompt or edit direction." },
        { status: 400 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "demo-build",
        },
      },
    });

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: `Generate an editable Cardboard video cut plan (${aspectRatio}) for: "${prompt}"`,
      config: {
        systemInstruction:
          "You are Cardboard's AI video director. Produce a structured, concise timeline cut plan with 3–4 shots, a crisp caption track snippet, a short video clip sequence string (like '04 | hook · 12 | demo · 24 | reveal'), an audio track description, and a plain-language summary.",
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "Short 2-4 word project title.",
            },
            summary: {
              type: Type.STRING,
              description: "1-2 sentence director summary of the assembled cut.",
            },
            aspectRatio: {
              type: Type.STRING,
              description: "Aspect ratio like 16:9, 9:16, 1:1, or 21:9.",
            },
            duration: {
              type: Type.STRING,
              description: "Total duration like 0:30 or 1:05.",
            },
            captionsTrack: {
              type: Type.STRING,
              description: "Opening kinetic caption line under 40 chars.",
            },
            videoTrack: {
              type: Type.STRING,
              description: "Timeline segment markers e.g. '04 | intro · 16 | demo · 28 | cta'.",
            },
            audioTrack: {
              type: Type.STRING,
              description: "Score and voiceover mix summary.",
            },
            shots: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  timecode: { type: Type.STRING },
                  label: { type: Type.STRING },
                  detail: { type: Type.STRING },
                },
              },
            },
          },
        },
      },
    });

    const rawJson = (response.text ?? "{}").trim();
    const plan = JSON.parse(rawJson);

    return NextResponse.json({ plan });
  } catch (err) {
    console.error("Error generating director cut plan:", err);
    const message =
      err instanceof Error ? err.message : "Failed to generate cut plan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
