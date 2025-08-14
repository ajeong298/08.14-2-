
import React, { useRef, useEffect, useState, useCallback } from 'react';
import { CameraIcon } from './icons';

interface WebcamCaptureProps {
  onCapture: (imageSrc: string) => void;
  onClose: () => void;
}

const WebcamCapture: React.FC<WebcamCaptureProps> = ({ onCapture, onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mediaStream: MediaStream;
    const enableWebcam = async () => {
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
        setStream(mediaStream);
        if (videoRef.current) {
          videoRef.current.srcObject = mediaStream;
        }
      } catch (err) {
        console.error("Error accessing webcam:", err);
        setError("웹캠에 접근할 수 없습니다. 브라우저 설정을 확인해주세요.");
      }
    };

    enableWebcam();

    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const handleCapture = useCallback(() => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl);
      }
      onClose();
    }
  }, [onCapture, onClose]);
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
        <div className="bg-white p-6 rounded-lg shadow-2xl max-w-2xl w-full">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">웹캠 촬영</h3>
            {error && <p className="text-red-500 mb-4">{error}</p>}
            <div className="relative bg-gray-900 rounded-md overflow-hidden aspect-video">
                 <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                 {!stream && !error && <div className="absolute inset-0 flex items-center justify-center text-white">웹캠을 불러오는 중...</div>}
            </div>
            <div className="mt-6 flex justify-end space-x-3">
                <button
                    onClick={onClose}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
                >
                    취소
                </button>
                <button
                    onClick={handleCapture}
                    disabled={!stream}
                    className="px-6 py-2 bg-teal-500 text-white font-semibold rounded-md hover:bg-teal-600 transition-colors flex items-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                    <CameraIcon className="w-5 h-5" />
                    촬영하기
                </button>
            </div>
        </div>
    </div>
  );
};

export default WebcamCapture;
