import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini AI client
// Note: process.env.API_KEY is handled by the environment
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateIcebreaker = async (
  myInterests: string[],
  theirInterests: string[],
  tone: 'funny' | 'deep' | 'casual' = 'casual'
): Promise<string> => {
  try {
    const prompt = `
      Generate a conversation starter (icebreaker) for a social app called "Morocco Hangout".
      
      User A Interests: ${myInterests.join(', ')}
      User B Interests: ${theirInterests.join(', ')}
      
      The tone should be: ${tone}.
      Keep it short, engaging, and culturally relevant to a modern social platform.
      Do not include quotes around the output. Just the text.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are a helpful social assistant helping people connect.",
      }
    });

    return response.text || "Hey! I noticed we have similar interests. How's it going?";
  } catch (error) {
    console.error("Error generating icebreaker:", error);
    // Fallback in case of API error
    return "Hey! I saw your profile and thought I'd say hi. What are you up to?";
  }
};