
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ImageUploader from './components/ImageUploader';
import Spinner from './components/Spinner';
import EmotionAnalysis from './components/EmotionAnalysis';
import AICounselor from './components/AICounselor';
import { analyzeImageEmotions } from './services/geminiService';
import { AnalysisResult } from './types';

function App() {
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageReady = useCallback((base64: string, dataUrl: string) => {
    setImageBase64(base64);
    setImageDataUrl(dataUrl);
    setAnalysisResult(null);
    setError(null);
  }, []);

  const handleAnalyzeClick = async () => {
    if (!imageBase64) return;
    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const result = await analyzeImageEmotions(imageBase64);
      setAnalysisResult(result);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("알 수 없는 오류가 발생했습니다.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setImageBase64(null);
    setImageDataUrl(null);
    setAnalysisResult(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <Header />
      <main className="w-full max-w-2xl mx-auto flex flex-col items-center space-y-8">
        {!imageDataUrl && <ImageUploader onImageReady={handleImageReady} />}

        {imageDataUrl && (
          <div className="w-full p-8 bg-white rounded-xl shadow-lg border border-gray-200">
            <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">선택된 사진</h2>
            <img src={imageDataUrl} alt="분석할 사진" className="rounded-lg shadow-md max-h-96 w-auto mx-auto" />
          </div>
        )}

        {error && (
            <div className="w-full p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
                <p className="font-bold">오류 발생</p>
                <p>{error}</p>
            </div>
        )}

        {isLoading && <Spinner message="당신의 감정을 분석하고 있어요..." />}
        
        {analysisResult && (
          <>
            <EmotionAnalysis scores={analysisResult.emotionScores} />
            <AICounselor message={analysisResult.counselorMessage} />
          </>
        )}
        
        {imageDataUrl && !isLoading && (
            <div className="flex space-x-4">
                <button
                    onClick={handleReset}
                    className="px-6 py-3 bg-gray-500 text-white font-semibold rounded-lg shadow-md hover:bg-gray-600 transition-transform transform hover:scale-105"
                >
                    다시하기
                </button>
                <button
                    onClick={handleAnalyzeClick}
                    disabled={isLoading}
                    className="px-8 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-bold rounded-lg shadow-lg hover:shadow-xl transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {analysisResult ? '다시 분석하기' : '감정 분석하기'}
                </button>
            </div>
        )}

      </main>
      <footer className="w-full text-center py-6 mt-8">
        <p className="text-gray-500 text-sm">Powered by Google Gemini API</p>
      </footer>
    </div>
  );
}

export default App;
