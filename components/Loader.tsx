import React from 'react';

const Loader = () => {
  return (
    <div className="absolute inset-0 bg-white bg-opacity-70 flex flex-col items-center justify-center z-10">
      <div className="w-16 h-16 border-4 border-t-4 border-gray-300 border-t-cyan-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-lg text-cyan-600">AI is thinking...</p>
    </div>
  );
};

export default Loader;