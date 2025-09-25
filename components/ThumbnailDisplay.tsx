
import React from 'react';
import Spinner from './Spinner';

interface ThumbnailDisplayProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

const ThumbnailDisplay: React.FC<ThumbnailDisplayProps> = ({ imageUrl, isLoading, error }) => {
  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="text-center space-y-3">
          <Spinner />
          <p className="text-gray-400">AI is crafting your thumbnail... this may take a moment.</p>
        </div>
      );
    }
    if (error) {
      return (
         <div className="text-center text-red-400 bg-red-900/50 border border-red-700 p-4 rounded-lg">
          <h3 className="font-bold">Generation Failed</h3>
          <p className="text-sm">{error}</p>
        </div>
      );
    }
    if (imageUrl) {
      return (
        <div className="space-y-4">
          <img
            src={imageUrl}
            alt="Generated thumbnail"
            className="rounded-lg shadow-2xl shadow-purple-900/50 w-full object-contain"
          />
           <a
            href={imageUrl}
            download="ai-thumbnail.png"
            className="block w-full text-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 focus:ring-offset-gray-900 transition-colors"
          >
            Download Thumbnail
          </a>
        </div>
      );
    }
    return (
      <div className="text-center text-gray-500">
        <p>Your generated thumbnail will appear here.</p>
      </div>
    );
  };

  return (
    <div className="w-full max-w-lg min-h-[20rem] flex items-center justify-center bg-gray-800/50 p-8 rounded-2xl border border-gray-700 shadow-lg">
      {renderContent()}
    </div>
  );
};

export default ThumbnailDisplay;
