
import { GoogleGenAI, Type } from "@google/genai";
import { PredictionResult } from "../types";

// Initialized GoogleGenAI with a direct reference to process.env.API_KEY as per the coding guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIPrediction = async (
  history: any[], 
  manualJolly?: number | null, 
  manualSuperstar?: number | null
): Promise<PredictionResult> => {
  const jollyContext = manualJolly 
    ? `Numero Jolly desiderato: ${manualJolly}. Utilizza questo valore.` 
    : "Genera un numero Jolly (1-90) ottimale basandoti sui pattern.";
  
  const superstarContext = manualSuperstar 
    ? `Numero Superstar desiderato: ${manualSuperstar}. Utilizza questo valore.` 
    : "Genera un numero Superstar (1-90) ottimale basandoti sui pattern.";

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analizza questi dati storici del SuperEnalotto e genera una previsione completa (sestina, jolly e superstar).
    Dati recenti: ${JSON.stringify(history)}
    Vincoli Utente: ${jollyContext} ${superstarContext}
    Restituisci il risultato esclusivamente in formato JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          combination: {
            type: Type.ARRAY,
            items: { type: Type.NUMBER },
            description: "6 numeri unici tra 1 e 90"
          },
          jolly: {
            type: Type.NUMBER,
            description: "Numero Jolly previsto"
          },
          superstar: {
            type: Type.NUMBER,
            description: "Numero Superstar previsto"
          },
          confidence: {
            type: Type.NUMBER,
            description: "Livello di fiducia da 0 a 100"
          },
          reasoning: {
            type: Type.STRING,
            description: "Spiegazione della strategia (max 200 caratteri)"
          }
        },
        required: ["combination", "jolly", "superstar", "confidence", "reasoning"]
      }
    }
  });

  return JSON.parse(response.text || "{}");
};

export const getStatisticalInsights = async (history: any[]): Promise<string> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Basandoti sui dati del SuperEnalotto: ${JSON.stringify(history)}, fornisci 3 brevi consigli strategici (massimo 15 parole ciascuno) per migliorare le probabilità matematiche (es. bilanciamento pari/dispari, somme).`,
    config: {
        systemInstruction: "Sei un esperto di statistica e calcolo delle probabilità applicato ai giochi numerici a quota fissa."
    }
  });
  return response.text || "Nessun consiglio disponibile al momento.";
};
