
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="w-full text-center py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-transparent bg-clip-text">
            AI 감정 분석 마음 쉼터
        </h1>
        <p className="text-lg text-gray-600">
            사진 속 당신의 마음을 읽고 따뜻한 위로를 건네드려요.
        </p>
    </header>
  );
};

export default Header;
