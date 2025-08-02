import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  console.log("Gemini API Key:", process.env.GEMINI_API_KEY);
  const { prompt } = await req.json();
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json({ result: 'Gemini API key not set. Please add it to .env.local.' }, { status: 500 });
  }

  try {
    const geminiRes = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=' + apiKey, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
      }),
    });
    const geminiData = await geminiRes.json();
    const result = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text || 'No response from Gemini.';
    return NextResponse.json({ result });
  } catch (err) {
    return NextResponse.json({ result: 'Error calling Gemini API.' }, { status: 500 });
  }
} 