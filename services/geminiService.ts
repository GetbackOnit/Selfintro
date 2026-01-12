
import { GoogleGenAI } from "@google/genai";
import { PortraitStyle } from "../types";
import { TRANSFORMATION_PROMPTS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function transformImage(
  base64Image: string,
  style: PortraitStyle
): Promise<string> {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY가 설정되지 않았습니다.");
  }

  const model = 'gemini-2.5-flash-image';
  const prompt = TRANSFORMATION_PROMPTS[style];

  // Extract base64 data only (remove prefix if exists)
  const base64Data = base64Image.split(',')[1] || base64Image;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: 'image/jpeg',
            },
          },
          {
            text: prompt,
          },
        ],
      },
    });

    const candidate = response.candidates?.[0];
    if (!candidate) throw new Error("결과를 생성하지 못했습니다.");

    for (const part of candidate.content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("이미지 데이터를 찾을 수 없습니다.");
  } catch (error: any) {
    console.error("Transformation Error:", error);
    throw new Error(error.message || "이미지 변환 중 오류가 발생했습니다.");
  }
}
