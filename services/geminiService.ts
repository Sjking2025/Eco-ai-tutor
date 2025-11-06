import { GoogleGenAI, Type, Chat } from "@google/genai";
import type { CarbonFootprintInput, CarbonFootprintResult, ChatMessage } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getEcoTutorResponse = async (history: ChatMessage[], newMessage: string): Promise<string> => {
  // The UI displays an initial message from the model. To create a valid conversation history
  // for the API (which must start with a user message), we exclude this initial greeting.
  const processedHistory = history.length > 1 ? history.slice(1) : [];

  const chatHistory = processedHistory.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.text }],
  }));
  
  const chat: Chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    history: chatHistory,
    config: {
      systemInstruction: 'You are Eco-AI Tutor, a friendly and knowledgeable assistant dedicated to teaching about environmental sustainability. Explain concepts clearly, provide actionable advice, and maintain a positive, encouraging tone. Keep your answers concise and easy to understand.',
    },
  });

  try {
    const response = await chat.sendMessage({ message: newMessage });
    return response.text;
  } catch (error) {
    console.error("Error getting response from Gemini:", error);
    // Re-throw the error to be handled by the component
    throw error;
  }
};

export const getEcoTipOfTheDay = async (): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: "Provide a single, short, and actionable eco-friendly tip of the day.",
            config: {
                systemInstruction: "You are an eco-awareness assistant. Your goal is to provide a very short, encouraging, and actionable tip. Keep it under 15 words. For example: 'Turn off the tap while brushing your teeth to save water.' or 'Choose loose vegetables to avoid plastic packaging.'"
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error getting eco tip:", error);
        return "Reduce, Reuse, Recycle - the three golden rules of sustainability!";
    }
}


export const calculateCarbonFootprint = async (data: CarbonFootprintInput): Promise<CarbonFootprintResult | null> => {
  const prompt = `
    As a carbon footprint expert, analyze the following detailed user lifestyle data. Provide:
    1. An estimated annual carbon footprint in metric tons of CO2 equivalent.
    2. A brief, one-paragraph friendly assessment.
    3. Three personalized, actionable suggestions for reduction.
    4. A percentage breakdown of the footprint into three categories: 'transportation', 'household', and 'diet_waste'. The sum of these percentages must be 100.

    User Data:
    - Transportation:
      - Weekly car distance: ${data.transportation.carDistance} km
      - Car fuel type: ${data.transportation.carFuelType}
      - Weekly public transport distance: ${data.transportation.publicTransportDistance} km
      - Annual short-haul flight hours (< 3 hrs): ${data.transportation.flightsShort} hours
      - Annual long-haul flight hours (>= 3 hrs): ${data.transportation.flightsLong} hours
    - Household Energy:
      - Monthly electricity consumption: ${data.household.electricityKwh} kWh
      - Primary electricity source: ${data.household.electricitySource}
      - Primary home heating source: ${data.household.heatingSource}
    - Diet & Waste:
      - Primary diet type: ${data.diet}
      - Weekly non-recyclable waste produced: ${data.waste} kg

    Please return the result in a JSON object format.
  `;

  const schema = {
    type: Type.OBJECT,
    properties: {
      footprint: {
        type: Type.NUMBER,
        description: 'The estimated annual carbon footprint in metric tons of CO2 equivalent.',
      },
      assessment: {
        type: Type.STRING,
        description: 'A brief, one-paragraph friendly assessment of the user\'s footprint (e.g., below average, average, above average for their region).',
      },
      suggestions: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: 'A short, actionable title for the suggestion.',
            },
            description: {
              type: Type.STRING,
              description: 'A detailed explanation of the suggestion and its impact.',
            },
          },
          required: ['title', 'description'],
        },
      },
      breakdown: {
        type: Type.OBJECT,
        description: 'A percentage breakdown of the footprint. The sum must be 100.',
        properties: {
            transportation: { type: Type.NUMBER, description: 'Percentage from transportation.' },
            household: { type: Type.NUMBER, description: 'Percentage from household energy.' },
            diet_waste: { type: Type.NUMBER, description: 'Percentage from diet and waste.' },
        },
        required: ['transportation', 'household', 'diet_waste'],
      }
    },
    required: ['footprint', 'assessment', 'suggestions', 'breakdown'],
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText) as CarbonFootprintResult;
    return result;

  } catch (error) {
    console.error("Error calculating carbon footprint:", error);
    return null;
  }
};