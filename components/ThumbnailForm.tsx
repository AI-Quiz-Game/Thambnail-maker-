
import React, { useState, useRef } from 'react';
import type { ThumbnailGenerationParams } from '../types';
import SparklesIcon from './icons/SparklesIcon';
import UploadIcon from './icons/UploadIcon';

interface ThumbnailFormProps {
  onGenerate: (params: ThumbnailGenerationParams) => void;
  isLoading: boolean;
}

const ThumbnailForm: React.FC<ThumbnailFormProps> = ({ onGenerate, isLoading }) => {
  const [title, setTitle] = useState('');
  const [keyPoints, setKeyPoints] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 4 * 1024 * 1024) { // 4MB limit
        setError('Image size must be less than 4MB.');
        return;
      }
      setImageFile(file);
      setError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!title) {
      setError('Title is required.');
      return;
    }
    if (!imageFile) {
      setError('An image is required.');
      return;
    }
    setError(null);
    onGenerate({ title, keyPoints, image: imageFile });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-lg space-y-6 bg-gray-800/50 p-8 rounded-2xl border border-gray-700 shadow-lg">
      <div className="space-y-2">
        <label htmlFor="title" className="block text-sm font-medium text-gray-300">
          Thumbnail Title <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., The Ultimate AI Showdown"
          className="w-full bg-gray-900 border border-gray-600 rounded-md px-4 py-2 text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
          required
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="keyPoints" className="block text-sm font-medium text-gray-300">
          Key Points (Optional)
        </label>
        <textarea
          id="keyPoints"
          value={keyPoints}
          onChange={(e) => setKeyPoints(e.target.value)}
          placeholder="e.g., shocking results, easy to follow, game changer"
          rows={3}
          className="w-full bg-gray-900 border border-gray-600 rounded-md px-4 py-2 text-white placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
        />
      </div>

      <div className="space-y-2">
         <label className="block text-sm font-medium text-gray-300">
            Base Image <span className="text-red-500">*</span>
        </label>
        <div 
          className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md cursor-pointer hover:border-purple-500 transition"
          onClick={() => fileInputRef.current?.click()}
        >
            <div className="space-y-1 text-center">
                {imagePreview ? (
                    <img src={imagePreview} alt="Image preview" className="mx-auto h-24 w-auto rounded-md" />
                ) : (
                    <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                )}
                <div className="flex text-sm text-gray-400">
                    <p className="pl-1">{imageFile ? imageFile.name : 'Click to upload or drag and drop'}</p>
                </div>
                <p className="text-xs text-gray-500">PNG, JPG, WEBP up to 4MB</p>
            </div>
        </div>
        <input
            id="file-upload"
            name="file-upload"
            type="file"
            className="sr-only"
            ref={fileInputRef}
            onChange={handleImageChange}
            accept="image/png, image/jpeg, image/webp"
        />
      </div>
      
      {error && <p className="text-sm text-red-400 text-center">{error}</p>}

      <button
        type="submit"
        disabled={isLoading}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
      >
        {isLoading ? (
          <>
            <span>Generating...</span>
          </>
        ) : (
          <>
            <SparklesIcon className="h-5 w-5" />
            <span>Generate Thumbnail</span>
          </>
        )}
      </button>
    </form>
  );
};

export default ThumbnailForm;
