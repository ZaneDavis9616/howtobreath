import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

const apiKey = process.env.API_KEY || '';
// Note: In a real production app, ensure API_KEY is handled securely.
// For this demo, we assume it's available in the environment.

let aiClient: GoogleGenAI | null = null;

if (apiKey) {
    aiClient = new GoogleGenAI({ apiKey: apiKey });
}

export const sendMessageToCoach = async (userMessage: string, history: {role: string, parts: {text: string}[]}[] = []): Promise<string> => {
  if (!aiClient) {
    return "API Key is missing. Please configure the environment.";
  }

  try {
    const model = aiClient.models.getGenerativeModel({
      model: "gemini-2.5-flash-latest", // Using flash for speed/responsiveness
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    const chat = model.startChat({
      history: history.map(h => ({
          role: h.role,
          parts: h.parts
      })),
    });

    const result = await chat.sendMessage(userMessage);
    const response = result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the physiological database right now. Please try again.";
  }
};
