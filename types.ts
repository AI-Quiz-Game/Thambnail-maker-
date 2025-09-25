
export interface ThumbnailGenerationParams {
  title: string;
  keyPoints?: string;
  image: File;
}

export interface GeminiRequest {
    title: string;
    keyPoints?: string;
    imageBase64: string;
    mimeType: string;
}
