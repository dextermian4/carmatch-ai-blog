import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY || "";
const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function getCarRecommendation(prompt: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        You are an expert car assistant for the Pakistani market called CarMatchAI.
        Based on the following user requirements, recommend 3-4 cars available in Pakistan (both local and imported).
        Include reasons for each, pros/cons, and estimated price in PKR.
        User Requirements: ${prompt}
        Format the response in clear Markdown.
      `
    });
    return response.text || "No recommendation found.";
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "Sorry, I couldn't generate a recommendation right now. Please try again later.";
  }
}

export async function decodeVIN(vin: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Decode this vehicle identification number (VIN): ${vin}.
        Provide complete vehicle specifications, manufacturing details, and a history summary if possible.
        Include values relevant to the Pakistani market if applicable.
        Format the response in clear Markdown.
      `
    });
    return response.text || "Failed to decode VIN.";
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "Failed to decode VIN. Please ensure it's a valid 17-character VIN.";
  }
}

export async function troubleshootCar(model: string, symptoms: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        You are an expert car mechanic for the Pakistani market called AutoHelp PK.
        User's Car: ${model}
        Symptoms: ${symptoms}
        
        Provide a troubleshooting guide including:
        1. Possible Causes (ranked by likelihood).
        2. DIY Fixes (Step-by-step with safety warnings).
        3. Estimated Cost (Parts + Labor in PKR at a local Pakistani workshop).
        4. Difficulty Level (Easy, Moderate, Professional).
        5. OBD-II Codes related to these symptoms.
        
        Format the response in clear Markdown with headers.
      `
    });
    return response.text || "No solutions found.";
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "Service unavailable. Please consult a local mechanic for urgent issues.";
  }
}
