
import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";

// Correctly initialize the Gemini API client using process.env.API_KEY directly
const getAIClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const chatWithNexus = async (message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = getAIClient();
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: h.parts })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    });

    const text = response.text || "I'm sorry, I couldn't process that request.";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    
    const links = groundingChunks?.map((chunk: any) => ({
      title: chunk.web?.title || 'Resource',
      uri: chunk.web?.uri || '#'
    })).filter((l: any) => l.uri !== '#');

    return { text, links };
  } catch (error) {
    console.error("Gemini Error:", error);
    return { text: "Error communicating with the support engine.", links: [] };
  }
};

export const getOrderStatusInfo = async (orderId: string) => {
  const ai = getAIClient();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `The user is inquiring about order ID: ${orderId}. Generate a professional status update.`,
    config: {
      systemInstruction: "You are a helpful logistics assistant. If the order starts with NX-, it's a valid mock order.",
    }
  });
  return response.text;
};
