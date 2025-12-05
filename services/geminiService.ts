import { GoogleGenAI, Type } from "@google/genai";
import { PersonaType, ProductPromo, GeneratedContent } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAdCopy = async (
  product: ProductPromo,
  persona: PersonaType
): Promise<GeneratedContent | null> => {
  const modelId = "gemini-2.5-flash";

  const prompt = `
    You are a marketing expert for 'Supermercado Rampani', a local supermarket in Assis Chateaubriand.
    Write a social media ad for the following product: ${product.name}.
    Original Price: R$ ${product.originalPrice.toFixed(2)}.
    Discount Price: R$ ${product.discountPrice.toFixed(2)}.
    
    Target Persona: ${persona}.
    
    Persona Context:
    - If 'Caçador de Ofertas': Focus on the 28% discount, aggressive pricing, economy, and comparing prices.
    - If 'Cliente da Conveniência': Focus on delivery, saving time, purchasing via the website/app, and free shipping over R$ 120.00.

    Tone: Urgent, friendly, and local.
    Include emojis.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            headline: { type: Type.STRING, description: "Catchy short title for the image/banner" },
            caption: { type: Type.STRING, description: "Full caption for Instagram/Facebook" },
            callToAction: { type: Type.STRING, description: "Short CTA button text" },
            hashtags: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING },
              description: "5 relevant hashtags"
            }
          },
          required: ["headline", "caption", "callToAction", "hashtags"]
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedContent;
    }
    return null;

  } catch (error) {
    console.error("Error generating ad copy:", error);
    return null;
  }
};

export const analyzeCompetitorImage = async (base64Image: string): Promise<string> => {
    // Placeholder for visual analysis if user uploads competitor flyers
    // Not implemented in UI for this version but structured for future use
    return "Analysis feature pending implementation.";
}
