
import React from 'react';
import { QuoteIcon } from './icons';

interface AICounselorProps {
  message: string;
}

const AICounselor: React.FC<AICounselorProps> = ({ message }) => {
  return (
    <div className="w-full p-8 bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl shadow-lg border border-gray-200">
      <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">AI 마음 상담사의 편지</h3>
      <div className="relative p-6 bg-white rounded-lg shadow-inner">
        <QuoteIcon className="absolute top-4 left-4 w-12 h-12 text-teal-100" />
        <p className="relative text-gray-700 leading-relaxed text-base whitespace-pre-wrap font-medium z-10">
          {message}
        </p>
      </div>
    </div>
  );
};

export default AICounselor;
