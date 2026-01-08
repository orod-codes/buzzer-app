
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratedSuggestion } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getCommunitySuggestions = async (interest?: string): Promise<GeneratedSuggestion[]> => {
  try {
    const prompt = interest 
      ? `Generate 6 diverse and exciting community ideas related to "${interest}".`
      : "Generate 6 diverse and exciting community ideas for a new social platform called 'Buzzer'.";

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: 'Creative name for the community' },
              description: { type: Type.STRING, description: 'Catchy 1-sentence description' },
              category: { type: Type.STRING, description: 'One word category (e.g. Gaming, Art, Tech)' },
            },
            required: ['name', 'description', 'category'],
          },
        },
      },
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Error fetching community suggestions:", error);
    return [];
  }
};

export const refineCommunityIdea = async (title: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a detailed 2-paragraph mission statement and core guidelines for a community named "${title}". Make it sound energetic and welcoming.`,
    });
    return response.text || "No details available.";
  } catch (error) {
    console.error("Error refining community idea:", error);
    return "Error generating details.";
  }
};
