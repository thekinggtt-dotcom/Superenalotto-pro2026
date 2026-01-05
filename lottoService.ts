
import { GoogleGenAI, Type } from "@google/genai";
import { LottoDraw } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchRealtimeDraws = async (): Promise<LottoDraw[]> => {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Trova le ultime 10 estrazioni del SuperEnalotto (inclusi data, 6 numeri principali, numero Jolly e numero Superstar). Restituisci i dati esclusivamente come un array di oggetti JSON validi seguendo l'interfaccia: { date: string (YYYY-MM-DD), numbers: number[], jolly: number, superstar: number }.",
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            date: { type: Type.STRING },
            numbers: { 
                type: Type.ARRAY, 
                items: { type: Type.NUMBER },
                description: "Array di 6 numeri principali"
            },
            jolly: { type: Type.NUMBER },
            superstar: { type: Type.NUMBER }
          },
          required: ["date", "numbers", "jolly", "superstar"]
        }
      }
    }
  });

  try {
    const data = JSON.parse(response.text || "[]");
    return data;
  } catch (e) {
    console.error("Errore nel parsing delle estrazioni real-time:", e);
    return [];
  }
};
