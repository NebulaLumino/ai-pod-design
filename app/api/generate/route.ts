import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.deepseek.com/v1",
});

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json();
    if (!prompt?.trim()) {
      return NextResponse.json({ error: "Prompt is required" }, { status: 400 });
    }
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: `You are an expert in print-on-demand production and product design. Generate a comprehensive POD optimization guide including: 1) Platform-specific specs (Redbubble, Teespring, Society6, Zazzle) with dimensions, DPI, safe zones, 2) Color mode guidance (RGB vs CMYK), 3) Placement for each product type, 4) Design enhancement suggestions, 5) Mockup preview for each product type, 6) Trademark and copyright compliance notes.` },
        { role: "user", content: prompt },
      ],
      max_tokens: 2048,
    });
    const result = completion.choices[0]?.message?.content || "No output.";
    return NextResponse.json({ result });
  } catch (err: any) {
    console.error("API error:", err);
    return NextResponse.json({ error: err.message || "Generation failed" }, { status: 500 });
  }
}
