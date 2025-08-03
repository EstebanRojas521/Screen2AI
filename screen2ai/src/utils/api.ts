import { GoogleGenAI } from "@google/genai";
import type { Part } from "@google/genai";

// Create Gemini client
const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });

export async function submitGeminiPrompt(text: string, images: string[]) {
  // ✅ Convert images to inlineData Parts
  const imageParts: Part[] = images.map((base64, i) => {
    const part = {
      inlineData: {
        mimeType: "image/png", // or "image/png", just make sure it's consistent with the data
        data: base64,
      },
    };
    console.log(`🖼️ Image ${i + 1} attached:`, {
      mimeType: part.inlineData.mimeType,
      base64Start: base64.slice(0, 30) + "...",
      size: base64.length,
    });
    return part;
  });

  // Combine image + text into prompt content
  const contents: Part[] = [
    ...imageParts,
    { text },
  ];

  try {
    const result = await ai.models.generateContent({
      model: "gemini-1.5-pro-latest", // or "gemini-1.5-pro-latest"
      contents,
    });

    const answer = result.text; // 👈 Important: `.text` is a getter, not a function
    return { message: answer ?? "Sin respuesta del modelo." };
  } catch (err) {
    console.error("❌ API error:", err);
    return { message: "Error al contactar con el modelo." };
  }
}
