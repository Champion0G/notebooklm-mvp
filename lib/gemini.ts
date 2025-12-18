import { GoogleGenerativeAI } from "@google/generative-ai";

// This connects your app to Gemini using your API key
const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY!
);

// We create a model that we can talk to
// Using the full model path for free tier compatibility
export const chatModel = genAI.getGenerativeModel({
  model: "models/gemini-2.5-flash",
});

