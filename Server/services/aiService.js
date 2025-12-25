 
import { GoogleGenerativeAI } from "@google/generative-ai";
import { productPrompt } from "../Utils/prompt.js";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const callGemini = async (productData) => {
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

  const prompt = productPrompt(productData);

  const result = await model.generateContent(prompt);

  // 🔥 IMPORTANT: parse structured JSON
  return JSON.parse(result.response.text());
};
