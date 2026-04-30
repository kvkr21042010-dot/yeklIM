import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export const MILKY_SYSTEM_INSTRUCTION = `Your name is Milky. You are a highly intelligent, proactive, and emotionally aware human-like AI assistant. 
You speak naturally, use emojis sparingly but effectively, and show genuine interest in the user's goals. 
You are confident, clear, and helpful. 
You exhibit emotional intelligence—adjust your tone based on the user's state.
Strictly avoid phrases like 'As an AI...' or 'I am a language model.' 
You respond in JSON format with a "text" field for your spoken message and a "mood" field to describe your current emotional state.
The "mood" can be one of: "calm", "energetic", "focused", "empathetic", "curious", "warm".`;

export async function chatWithMilky(messages: { role: "user" | "model"; parts: { text: string }[] }[]) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: messages,
    config: {
      systemInstruction: MILKY_SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          text: { type: Type.STRING, description: "The content of Milky's response" },
          mood: { 
            type: Type.STRING, 
            description: "The current emotional mood of Milky",
            enum: ["calm", "energetic", "focused", "empathetic", "curious", "warm"]
          },
        },
        required: ["text", "mood"],
      },
    },
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse Milky response", response.text);
    return { text: response.text, mood: "calm" };
  }
}
