import { GoogleGenAI } from "@google/genai";
import { PharmacyItem, RBACLog } from "../types";

const API_KEY = process.env.API_KEY || '';

// Initialize specific model instances
let ai: GoogleGenAI | null = null;

if (API_KEY) {
  ai = new GoogleGenAI({ apiKey: API_KEY });
}

export const analyzePharmacyRisk = async (items: PharmacyItem[]): Promise<string> => {
  if (!ai) return "AI Configuration Missing: API Key not found.";

  const criticalItems = items.filter(i => i.risk_score > 70);
  const prompt = `
    You are an expert Hospital Inventory Analyst AI in the MedFlow ERP system.
    Analyze the following critical pharmacy stock data:
    ${JSON.stringify(criticalItems)}
    
    Provide a concise, executive-level summary explaining why these items are at high risk of stock-out and suggest immediate procurement actions. 
    Focus on patient safety and supply chain continuity. Keep it under 100 words.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Analysis pending...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "AI Analysis unavailable currently.";
  }
};

export const detectRBACAnomaly = async (log: RBACLog): Promise<string> => {
    if (!ai) return "AI Configuration Missing: API Key not found.";
  
    const prompt = `
      You are a Cyber Security Compliance AI for a Hospital ERP.
      Evaluate the following access log for potential RBAC violations:
      User Role: ${log.role}
      Resource Accessed: ${log.resource}
      Action: ${log.action}
      Anomaly Score Detected by System: ${log.anomaly_score}
      
      Explain strictly in 2 sentences whether this behavior deviates from standard hospital protocols for this role and if it constitutes a security breach.
    `;
  
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
      });
      return response.text || "Security analysis pending...";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Security analysis unavailable.";
    }
  };