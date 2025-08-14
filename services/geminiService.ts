
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    emotionScores: {
      type: Type.OBJECT,
      properties: {
        joy: { type: Type.INTEGER, description: "기쁨 점수 (1~5 사이의 정수)" },
        sorrow: { type: Type.INTEGER, description: "슬픔 점수 (1~5 사이의 정수)" },
        surprise: { type: Type.INTEGER, description: "놀람 점수 (1~5 사이의 정수)" },
        anger: { type: Type.INTEGER, description: "분노 점수 (1~5 사이의 정수)" },
        love: { type: Type.INTEGER, description: "사랑/애정 점수 (1~5 사이의 정수)" },
      },
      required: ["joy", "sorrow", "surprise", "anger", "love"]
    },
    counselorMessage: {
      type: Type.STRING,
      description: "분석된 감정에 기반하여 심리상담가로서 건네는 따뜻하고 공감적인 한글 메시지. 최소 100자 이상."
    }
  },
  required: ["emotionScores", "counselorMessage"],
};

export async function analyzeImageEmotions(base64Image: string): Promise<AnalysisResult> {
  const imagePart = {
    inlineData: {
      mimeType: 'image/jpeg',
      data: base64Image,
    },
  };

  const textPart = {
    text: "You are a compassionate and insightful psychological counselor. Analyze the emotions in the provided image. Based on your analysis, provide two things in the response: 1. A score from 1 (very low) to 5 (very high) for each of the following emotions: Joy, Sorrow, Surprise, Anger, Love. 2. A warm, empathetic, and supportive message in Korean for the person in the photo, addressing the detected emotions. Your message should be comforting, at least 100 characters long, and offer a positive perspective. Speak in a gentle and warm tone."
  };

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: { parts: [imagePart, textPart] },
        config: {
            responseMimeType: "application/json",
            responseSchema: analysisSchema,
            temperature: 0.7,
        }
    });

    const jsonString = response.text;
    const result: AnalysisResult = JSON.parse(jsonString);

    // Validate scores are within 1-5 range
    Object.keys(result.emotionScores).forEach(key => {
        const emotion = key as keyof typeof result.emotionScores;
        result.emotionScores[emotion] = Math.max(1, Math.min(5, result.emotionScores[emotion]));
    });

    return result;

  } catch (error) {
    console.error("Error analyzing image with Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API 호출 중 오류가 발생했습니다: ${error.message}`);
    }
    throw new Error("Gemini API 호출 중 알 수 없는 오류가 발생했습니다.");
  }
}
