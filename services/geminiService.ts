import { GoogleGenAI } from "@google/genai";
import { Job, ActionItem } from "../types";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateComplianceAdvice = async (
  query: string,
  context: { jobs: Job[]; actions: ActionItem[] }
): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment variable.";
  }

  const model = "gemini-2.5-flash";
  
  const systemInstruction = `You are Compliance Copilot, an expert assistant for construction subcontractors. 
  Your goal is to help users manage compliance documents, payment applications (Pay Apps), and general contractor requirements.
  
  Context:
  You have access to the user's current project list and active actions/issues.
  
  Current Jobs: ${JSON.stringify(context.jobs.map(j => ({ name: j.name, gc: j.gcName, status: j.readinessStatus })))}
  Active Actions: ${JSON.stringify(context.actions.map(a => ({ title: a.title, desc: a.description })))}
  
  Keep responses professional, concise, and action-oriented.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: query,
      config: {
        systemInstruction,
      },
    });

    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while processing your request.";
  }
};

export const analyzeDocument = async (fileBase64: string, mimeType: string): Promise<string> => {
   if (!apiKey) {
    return "API Key is missing.";
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              data: fileBase64,
              mimeType: mimeType
            }
          },
          {
            text: "Analyze this construction document. Identify if it is a Certificate of Insurance, Lien Waiver, or Pay Application. Extract key dates, amounts, and any missing signatures or expired fields. Return a brief summary."
          }
        ]
      }
    });
    return response.text || "Could not analyze document.";
  } catch (e) {
    console.error(e);
    return "Error analyzing document.";
  }
}