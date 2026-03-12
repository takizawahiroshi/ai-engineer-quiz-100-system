import React, { useState, useEffect, useMemo, useCallback } from 'react';
import type { Section, Question, UserAnswer } from '../types';
import useTimer from '../hooks/useTimer';
import { ClockIcon } from './icons/ClockIcon';
import { CheckIcon } from './icons/CheckIcon';

interface QuizScreenProps {
  section: Section;
  onQuizComplete: (userAnswers: UserAnswer[], score: number) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ section, onQuizComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);

  const { formattedTime, isTimeUp, startTimer } = useTimer(section.timeLimitMinutes * 60);

  useEffect(() => {
    startTimer();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [section]);

  const currentQuestion: Question = section.questions[currentQuestionIndex];

  const handleOptionToggle = (option: string) => {
    if (currentQuestion.type === 'multiple-choice') {
      setSelectedOptions([option]);
    } else {
      setSelectedOptions(prev =>
        prev.includes(option) ? prev.filter(o => o !== option) : [...prev, option]
      );
    }
  };

  const handleNextQuestion = useCallback(() => {
    const newAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      answers: selectedOptions,
    };
    const updatedAnswers = [...userAnswers, newAnswer];
    setUserAnswers(updatedAnswers);
    setSelectedOptions([]);

    if (currentQuestionIndex < section.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Quiz finished
      let correctCount = 0;
      updatedAnswers.forEach(userAns => {
        const question = section.questions.find(q => q.id === userAns.questionId);
        if (question) {
            const correctAnswers = question.correctAnswer;
            const userAnsSet = new Set(userAns.answers);
            const correctAnsSet = new Set(correctAnswers);
            if (userAnsSet.size === correctAnsSet.size && [...userAnsSet].every(ans => correctAnsSet.has(ans))) {
                correctCount++;
            }
        }
      });
      const score = Math.round((correctCount / section.questions.length) * 100);
      onQuizComplete(updatedAnswers, score);
    }
  }, [currentQuestion, selectedOptions, userAnswers, currentQuestionIndex, section.questions, onQuizComplete]);

  useEffect(() => {
    if (isTimeUp) {
      handleNextQuestion();
    }
  }, [isTimeUp, handleNextQuestion]);

  const progressPercentage = useMemo(
    () => ((currentQuestionIndex + 1) / section.questions.length) * 100,
    [currentQuestionIndex, section.questions.length]
  );
  
  return (
    <div className="w-full max-w-3xl mx-auto p-4 sm:p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-400">{section.emoji} {section.title}</h2>
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-700/50 rounded-full font-semibold text-lg">
          <ClockIcon className="w-6 h-6 text-amber-400" />
          <span>{formattedTime}</span>
        </div>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-slate-300 mb-1">
            <span>問題 {currentQuestionIndex + 1} / {section.questions.length}</span>
            <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2.5">
          <div className="bg-gradient-to-r from-cyan-500 to-emerald-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progressPercentage}%` }}></div>
        </div>
      </div>

      {/* Question */}
      <div key={currentQuestion.id}>
        <p className="text-lg sm:text-xl font-semibold mb-2 text-slate-100">
           {currentQuestion.question}
        </p>
        {currentQuestion.hint && <p className="text-sm text-amber-400/80 bg-amber-900/30 px-3 py-2 rounded-lg mb-6">💡 ヒント: {currentQuestion.hint}</p>}

        <div className="space-y-4">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedOptions.includes(option);
            const inputType = currentQuestion.type === 'multiple-choice' ? 'radio' : 'checkbox';
            
            return (
              <label
                key={index}
                className={`
                  flex items-center p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer
                  ${isSelected ? 'bg-cyan-900/50 border-cyan-400 shadow-lg' : 'bg-slate-700/50 border-slate-600 hover:border-slate-500'}
                `}
              >
                <input
                  type={inputType}
                  name="option"
                  checked={isSelected}
                  onChange={() => handleOptionToggle(option)}
                  className="hidden"
                />
                <div className={`
                  w-6 h-6 flex-shrink-0 border-2 rounded-md mr-4 flex items-center justify-center transition-all duration-200
                  ${isSelected ? 'bg-cyan-500 border-cyan-400' : 'border-slate-500'}
                `}>
                  {isSelected && <CheckIcon className="w-4 h-4 text-white" />}
                </div>
                <span className="text-base text-slate-200">{option}</span>
              </label>
            );
          })}
        </div>
      </div>

      <button
        onClick={handleNextQuestion}
        disabled={selectedOptions.length === 0}
        className="mt-8 w-full py-3 px-6 bg-emerald-600 text-white font-bold text-lg rounded-lg shadow-md hover:bg-emerald-500 transition-all duration-300 disabled:bg-slate-600 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {currentQuestionIndex < section.questions.length - 1 ? '次の問題へ' : '完了'}
      </button>
    </div>
  );
};

export default QuizScreen;