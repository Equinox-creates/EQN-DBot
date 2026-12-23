import { GoogleGenAI } from "@google/genai";
import fs from "fs";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
async function test() {
  const parts = [];
  parts.push({
    inlineData: {
      data: Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64").toString("base64"),
      mimeType: "image/png"
    }
  });
  parts.push("What is this image?");
  
  try {
    const res = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: parts
    });
    console.log(res.text);
  } catch(e) {
    console.error(e.message);
  }
}
test();
