import { NextRequest, NextResponse } from 'next/server';

// Mark this route as using Node.js runtime
export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('pdf') as File;

        if (!file) {
            return NextResponse.json({ error: 'No PDF file provided' }, { status: 400 });
        }

        console.log('Processing PDF:', file.name, 'Size:', file.size);

        // For now, return a mock response to test if the upload works
        // We'll add actual PDF parsing later
        const mockText = `This is a placeholder for PDF content from ${file.name}. 
    
The PDF upload is working correctly. In a production environment, this would contain the actual extracted text from the PDF.

Key Economics Concepts:
- Supply and Demand
- Market Equilibrium  
- Price Elasticity
- Consumer Surplus
- Producer Surplus

This mock content allows you to test the chat functionality with context.`;

        return NextResponse.json({
            text: mockText,
            pages: 1,
            info: { Title: file.name }
        });
    } catch (error: any) {
        console.error('PDF processing error:', error);
        console.error('Error message:', error.message);
        return NextResponse.json(
            { error: 'Failed to process PDF', details: error.message },
            { status: 500 }
        );
    }
}
