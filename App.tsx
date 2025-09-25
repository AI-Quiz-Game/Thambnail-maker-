
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ThumbnailForm from './components/ThumbnailForm';
import ThumbnailDisplay from './components/ThumbnailDisplay';
import { generateThumbnail } from './services/geminiService';
import { toBase64 } from './utils/fileUtils';
import type { ThumbnailGenerationParams } from './types';

function App() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateThumbnail = useCallback(async (params: ThumbnailGenerationParams) => {
    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const imageBase64 = await toBase64(params.image);
      const imageUrl = await generateThumbnail({
        title: params.title,
        keyPoints: params.keyPoints,
        imageBase64,
        mimeType: params.image.type,
      });
      setGeneratedImageUrl(imageUrl);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans flex flex-col items-center p-4 selection:bg-purple-500/30">
        <div className="w-full max-w-6xl mx-auto py-8">
            <Header />
            <main className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
                <ThumbnailForm onGenerate={handleGenerateThumbnail} isLoading={isLoading} />
                <ThumbnailDisplay imageUrl={generatedImageUrl} isLoading={isLoading} error={error} />
            </main>
             <footer className="text-center mt-16 text-gray-500 text-sm">
                <p>Powered by Google Gemini. Designed for creators.</p>
            </footer>
        </div>
    </div>
  );
}

export default App;
