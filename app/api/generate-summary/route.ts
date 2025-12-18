import { chatModel } from "@/lib/gemini";
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    try {
        const { videoTranscript, videoTitle } = await req.json();

        if (!videoTranscript) {
            return NextResponse.json({ error: 'No transcript provided' }, { status: 400 });
        }

        const prompt = `You are an expert economics teacher creating a study summary.

Based on this video transcript, create a comprehensive summary with:
1. Key Concepts (3-5 main ideas)
2. Important Definitions
3. Exam Tips (what students should remember)
4. Practice Questions (2-3 questions to test understanding)

Video Title: ${videoTitle || 'Economics Video'}

Transcript:
${videoTranscript}

Format your response in a clear, structured way with headings.`;

        const result = await chatModel.generateContent(prompt);
        const summary = result.response.text();

        return NextResponse.json({ summary });
    } catch (error: any) {
        console.error('Video summary error:', error);
        return NextResponse.json(
            { error: 'Failed to generate summary', details: error.message },
            { status: 500 }
        );
    }
}
