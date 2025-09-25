
import React from 'react';
import SparklesIcon from './icons/SparklesIcon';

const Header: React.FC = () => {
  return (
    <header className="text-center p-4">
      <div className="flex items-center justify-center gap-3 mb-2">
        <SparklesIcon className="w-10 h-10 text-purple-400" />
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 text-transparent bg-clip-text">
          AI Thumbnail Maker
        </h1>
      </div>
      <p className="text-gray-400 text-lg">
        Generate click-worthy YouTube thumbnails in seconds.
      </p>
    </header>
  );
};

export default Header;
