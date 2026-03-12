
export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string[];
  explanation: string;
  type: 'multiple-choice' | 'multiple-select';
  hint?: string;
}

export interface Section {
  id: number;
  title: string;
  emoji: string;
  description: string;
  questionCount: number;
  timeLimitMinutes: number;
  questions: Question[];
}

export interface UserAnswer {
  questionId: number;
  answers: string[];
}
