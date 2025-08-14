
import React from 'react';

const Spinner: React.FC<{ message: string }> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 my-8 p-8 bg-white/50 rounded-lg">
      <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-teal-500"></div>
      <p className="text-teal-700 font-medium text-lg">{message}</p>
    </div>
  );
};

export default Spinner;
