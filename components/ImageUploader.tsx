
import React, { useState, useRef, useCallback } from 'react';
import { CameraIcon, UploadIcon } from './icons';
import WebcamCapture from './WebcamCapture';

interface ImageUploaderProps {
  onImageReady: (base64: string, dataUrl: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageReady }) => {
  const [showWebcam, setShowWebcam] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        const base64 = dataUrl.split(',')[1];
        onImageReady(base64, dataUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleWebcamCapture = useCallback((dataUrl: string) => {
    const base64 = dataUrl.split(',')[1];
    onImageReady(base64, dataUrl);
    setShowWebcam(false);
  }, [onImageReady]);

  const triggerFileSelect = () => {
      fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-xl mx-auto p-8 bg-white rounded-xl shadow-lg border border-gray-200">
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-gray-700 mb-1">사진 선택하기</h2>
        <p className="text-gray-500 mb-6">당신의 감정을 분석할 사진을 올려주세요.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          onClick={triggerFileSelect}
          className="group flex flex-col items-center justify-center p-6 bg-teal-50 hover:bg-teal-100 border-2 border-dashed border-teal-300 rounded-lg text-teal-700 transition-all duration-300"
        >
          <UploadIcon className="w-12 h-12 mb-3 text-teal-400 group-hover:text-teal-500 transition-colors" />
          <span className="font-semibold">파일 업로드</span>
          <span className="text-sm text-teal-600">기기에서 사진 선택</span>
        </button>
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
            accept="image/png, image/jpeg, image/webp"
        />

        <button
          onClick={() => setShowWebcam(true)}
          className="group flex flex-col items-center justify-center p-6 bg-cyan-50 hover:bg-cyan-100 border-2 border-dashed border-cyan-300 rounded-lg text-cyan-700 transition-all duration-300"
        >
          <CameraIcon className="w-12 h-12 mb-3 text-cyan-400 group-hover:text-cyan-500 transition-colors" />
          <span className="font-semibold">웹캠 촬영</span>
          <span className="text-sm text-cyan-600">카메라로 바로 찍기</span>
        </button>
      </div>
      
      {showWebcam && <WebcamCapture onCapture={handleWebcamCapture} onClose={() => setShowWebcam(false)} />}
    </div>
  );
};

export default ImageUploader;
