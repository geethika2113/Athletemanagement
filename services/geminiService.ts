
import { GoogleGenAI, Type } from "@google/genai";
import { PerformanceMetric, Injury } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIPerformanceAnalysis = async (metrics: PerformanceMetric[], injuries: Injury[]) => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `
    As a world-class sports scientist and coach, analyze the following performance data and injury history for an elite athlete.
    
    Performance Data: ${JSON.stringify(metrics)}
    Injury History: ${JSON.stringify(injuries)}
    
    Provide a concise report including:
    1. Trend analysis (Speed, Stamina, Agility).
    2. Injury risk assessment based on current performance load.
    3. Three specific actionable tips for the next training cycle.
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "Unable to generate AI analysis at this time. Please check your data or try again later.";
  }
};

export const getCareerAdvice = async (milestones: any[]) => {
    const model = 'gemini-3-flash-preview';
    const prompt = `Based on these career milestones: ${JSON.stringify(milestones)}, suggest a 12-month career progression plan for an athlete aiming for professional excellence. Focus on commercial opportunities and skill development.`;
    
    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
        });
        return response.text;
    } catch (e) {
        return "Advice currently unavailable.";
    }
}
