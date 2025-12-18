import { chatModel } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { question, context } = body;

    if (!question) {
      return Response.json(
        { error: "No question provided" },
        { status: 400 }
      );
    }

    let prompt = `You are a friendly economics teacher helping a student study.
Explain things in very simple words with examples.
`;

    // Add context if provided
    if (context) {
      prompt += `\nUse the following study materials to answer the question:\n\n${context}\n\n`;
    }

    prompt += `Question: ${question}\n\nAnswer:`;

    const result = await chatModel.generateContent(prompt);
    const answer = result.response.text();

    return Response.json({ answer });
  } catch (error: any) {
    console.error("API ERROR:", error);
    console.error("Error message:", error?.message);
    console.error("Error status:", error?.status);
    console.error("Full error:", JSON.stringify(error, null, 2));

    return Response.json(
      {
        error: "Something went wrong on the server",
        details: error?.message || "Unknown error"
      },
      { status: 500 }
    );
  }
}

