import { GoogleGenAI } from "@google/genai";
import { UserSettings, Task } from "../types";

const createClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment variables.");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const generateMotivation = async (
  currentEarnings: number,
  tasks: Task[],
  settings: UserSettings
): Promise<string> => {
  const client = createClient();
  if (!client) return "Keep up the good work! (API Key missing)";

  const completedCount = tasks.filter(t => t.status === 'DONE').length;
  const todoCount = tasks.filter(t => t.status !== 'DONE').length;

  const prompt = `
    You are a friendly, humorous, and supportive work companion for a young professional.
    Context:
    - The user has earned ${settings.currencySymbol}${currentEarnings.toFixed(2)} so far today.
    - They have finished ${completedCount} tasks.
    - They have ${todoCount} tasks left to do.
    
    Task: Write a very short, punchy, and encouraging message (max 20 words). 
    Tone: Warm, slightly witty, acknowledging the money earned as a motivator.
    Example: "That's enough for a fancy coffee! Crush those last 2 tasks and let's go home."
  `;

  try {
    const response = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "You're doing great! Money is ticking!";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Keep pushing! Every second counts towards your goals.";
  }
};