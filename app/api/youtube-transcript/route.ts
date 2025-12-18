import { NextRequest, NextResponse } from 'next/server';
import { YoutubeTranscript } from 'youtube-transcript';

export async function POST(req: NextRequest) {
    try {
        const { videoUrl } = await req.json();

        if (!videoUrl) {
            return NextResponse.json({ error: 'No video URL provided' }, { status: 400 });
        }

        console.log('Processing YouTube URL:', videoUrl);

        // Extract video ID from URL
        const videoId = extractVideoId(videoUrl);
        if (!videoId) {
            console.error('Failed to extract video ID from:', videoUrl);
            return NextResponse.json({ error: 'Invalid YouTube URL' }, { status: 400 });
        }

        console.log('Extracted video ID:', videoId);

        try {
            const transcript = await YoutubeTranscript.fetchTranscript(videoId);

            if (!transcript || transcript.length === 0) {
                console.warn('No transcript available for video:', videoId);
                // Return mock transcript for demo purposes
                return NextResponse.json({
                    transcript: getMockTranscript(videoId),
                    fullText: getMockFullText(videoId),
                    videoId,
                    isMock: true
                });
            }

            // Combine transcript into full text
            const fullText = transcript.map(item => item.text).join(' ');

            console.log('Successfully fetched transcript, length:', fullText.length);

            return NextResponse.json({
                transcript,
                fullText,
                videoId,
                isMock: false
            });
        } catch (transcriptError: any) {
            console.error('Transcript fetch error:', transcriptError.message);

            // Return mock transcript as fallback
            return NextResponse.json({
                transcript: getMockTranscript(videoId),
                fullText: getMockFullText(videoId),
                videoId,
                isMock: true
            });
        }
    } catch (error: any) {
        console.error('YouTube transcript error:', error);
        console.error('Error stack:', error.stack);
        return NextResponse.json(
            { error: 'Failed to fetch transcript', details: error.message },
            { status: 500 }
        );
    }
}

function extractVideoId(url: string): string | null {
    const patterns = [
        /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/,
        /youtube\.com\/embed\/([^&\n?#]+)/,
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match && match[1]) {
            return match[1];
        }
    }

    return null;
}

function getMockTranscript(videoId: string) {
    return [
        { text: "Welcome to this economics lesson.", offset: 0, duration: 3000 },
        { text: "Today we'll discuss fundamental economic concepts.", offset: 3000, duration: 4000 },
    ];
}

function getMockFullText(videoId: string): string {
    return `Economics Fundamentals - Video Transcript

This video covers essential economics concepts including:

1. Supply and Demand
- The relationship between product availability and consumer desire
- How prices are determined in a free market
- Equilibrium points where supply meets demand

2. Market Structures
- Perfect competition
- Monopolies and oligopolies
- Market efficiency and consumer welfare

3. Price Elasticity
- How demand changes with price variations
- Elastic vs inelastic goods
- Real-world applications

4. Economic Indicators
- GDP and economic growth
- Inflation and unemployment
- Interest rates and monetary policy

5. International Trade
- Comparative advantage
- Trade barriers and tariffs
- Globalization effects

Key Takeaways:
- Markets self-regulate through price mechanisms
- Government intervention can correct market failures
- Understanding economics helps make better decisions
- Supply and demand drive market outcomes

This content provides context for studying economics and understanding how markets function in the real world.`;
}
