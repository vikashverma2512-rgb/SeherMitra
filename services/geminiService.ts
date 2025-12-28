import { GoogleGenAI } from "@google/genai";

// Initialize Gemini
// Note: In a real production app, this would likely be proxied through a backend to protect the key,
// or the key would be required from the user in a settings panel.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateJobDescription = async (role: string, wage: string, requirements: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key missing. Please configure your environment to use AI features.";
  }

  try {
    const model = ai.models.generateContent;
    const response = await model({
      model: 'gemini-3-flash-preview',
      contents: `Write a catchy, short, and professional job description for a street food vendor helper.
      Role: ${role}
      Wage: ${wage}
      Requirements: ${requirements}
      Tone: Energetic and reliable. Keep it under 50 words.`,
    });
    
    return response.text || "Could not generate description.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating description. Please try again.";
  }
};
