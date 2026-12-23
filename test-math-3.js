import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config();

async function test() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const cleanedContent = "limit as x approaches to 2 (x^2)";
  const aiPrompt = `You are a strict math evaluator for a counting bot. The user entered: "${cleanedContent}". Evaluate the mathematical expression. If it is a valid expression that evaluates to a single real number, output ONLY the resulting number (e.g., 4). If it is not a math expression or cannot be evaluated, output exactly "null". No explanation.`;
  const res = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: aiPrompt
  });
  console.log("Result:", res.text.trim());
}

test();
