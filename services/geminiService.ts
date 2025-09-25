
import { GoogleGenAI, Modality } from "@google/genai";
import { GeminiRequest } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateThumbnail(params: GeminiRequest): Promise<string> {
    const { title, keyPoints, imageBase64, mimeType } = params;

    const model = 'gemini-2.5-flash-image-preview';

    const prompt = `
        You are an expert YouTube thumbnail designer. Your goal is to create a viral, high-clickthrough-rate (CTR) thumbnail using the provided image as a base.

        **Instructions:**
        1.  **Analyze the Image:** Use the core subject of the uploaded image as the focal point.
        2.  **Incorporate Title:** Add the following title text prominently on the thumbnail: "${title}".
        3.  **Highlight Key Points:** If provided, subtly integrate these key ideas or words: "${keyPoints || 'None'}".
        4.  **Design Principles:**
            *   **Clarity & Readability:** Text must be large, bold, and easy to read on small screens. Use high-contrast colors. Add an outline or shadow to the text to make it pop.
            *   **Emotion & Intrigue:** The design should evoke curiosity or a strong emotion. Use vibrant colors and dynamic compositions.
            *   **Style:** Keep the style modern, clean, and professional. Avoid cluttering the image. Add subtle graphic elements like arrows, circles, or glows to draw attention if it enhances the thumbnail.
        
        Generate only the final image based on these instructions. Do not output any text response, only the edited image.
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: {
                parts: [
                    {
                        inlineData: {
                            data: imageBase64,
                            mimeType: mimeType,
                        },
                    },
                    {
                        text: prompt,
                    },
                ],
            },
            config: {
                responseModalities: [Modality.IMAGE, Modality.TEXT],
            },
        });

        const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

        if (imagePart && imagePart.inlineData) {
            return `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;
        } else {
            const textResponse = response.text;
            if (textResponse) {
                throw new Error(`AI returned text instead of an image: "${textResponse.substring(0, 100)}..."`);
            }
            throw new Error("AI did not return an image. Please try a different image or prompt.");
        }
    } catch (error) {
        console.error("Error generating thumbnail:", error);
        if (error instanceof Error) {
            throw new Error(`Failed to generate thumbnail: ${error.message}`);
        }
        throw new Error("An unknown error occurred during thumbnail generation.");
    }
}
