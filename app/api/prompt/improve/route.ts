import { GoogleGenAI, ThinkingLevel } from "@google/genai";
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
    const rawPrompt =
      typeof body?.prompt === "string" ? body.prompt.trim() : "";
    const aspectRatio =
      typeof body?.aspectRatio === "string" ? body.aspectRatio.trim() : "16:9";

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "demo-build",
        },
      },
    });

    const userInput = rawPrompt
      ? `Improve and sharpen this video creation prompt for Cardboard (${aspectRatio} format): "${rawPrompt}"`
      : `Create a compelling, concrete 1-sentence video prompt for a 30-second product launch video in ${aspectRatio} format.`;

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: userInput,
      config: {
        systemInstruction:
          "You are the Cardboard video prompt refiner. Return ONLY a single concise, production-ready video prompt (1 to 2 sentences max, under 220 characters) specifying subject, pacing, captions/audio, and export framing. Do not wrap in quotes or add markdown.",
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    const improvedPrompt = (response.text ?? "").trim().replace(/^["']|["']$/g, "");

    if (!improvedPrompt) {
      return NextResponse.json(
        { error: "Received an empty response from Gemini." },
        { status: 502 }
      );
    }

    return NextResponse.json({ improvedPrompt });
  } catch (err) {
    console.error("Error improving prompt:", err);
    const message =
      err instanceof Error ? err.message : "Failed to improve prompt.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
