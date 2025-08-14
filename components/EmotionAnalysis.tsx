
import React from 'react';
import { EmotionScores } from '../types';
import { StarIcon } from './icons';

interface EmotionAnalysisProps {
  scores: EmotionScores;
}

const emotionLabels: Record<keyof EmotionScores, string> = {
  joy: '기쁨',
  sorrow: '슬픔',
  surprise: '놀람',
  anger: '분노',
  love: '사랑',
};

const emotionColors: Record<keyof EmotionScores, string> = {
    joy: 'text-yellow-400',
    sorrow: 'text-blue-400',
    surprise: 'text-purple-400',
    anger: 'text-red-500',
    love: 'text-pink-400',
};


const RatingStars: React.FC<{ score: number, color: string }> = ({ score, color }) => (
    <div className="flex">
        {[...Array(5)].map((_, i) => (
            <StarIcon key={i} className={`w-6 h-6 ${i < score ? color : 'text-gray-300'}`} />
        ))}
    </div>
);


const EmotionAnalysis: React.FC<EmotionAnalysisProps> = ({ scores }) => {
  return (
    <div className="w-full p-8 bg-white rounded-xl shadow-lg border border-gray-200">
      <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">감정 분석 결과</h3>
      <div className="space-y-5">
        {(Object.keys(scores) as Array<keyof EmotionScores>).map((emotion) => (
          <div key={emotion} className="flex items-center justify-between">
            <span className={`text-lg font-medium w-16 ${emotionColors[emotion]}`}>{emotionLabels[emotion]}</span>
            <div className="flex-grow flex items-center ml-4">
               <RatingStars score={scores[emotion]} color={emotionColors[emotion]}/>
            </div>
            <span className={`text-lg font-bold w-8 text-right ${emotionColors[emotion]}`}>{scores[emotion]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmotionAnalysis;
