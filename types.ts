
export interface EmotionScores {
  joy: number;
  sorrow: number;
  surprise: number;
  anger: number;
  love: number;
}

export interface AnalysisResult {
  emotionScores: EmotionScores;
  counselorMessage: string;
}
