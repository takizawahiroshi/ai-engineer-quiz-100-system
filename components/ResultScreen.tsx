import React from 'react';
import type { Section, UserAnswer } from '../types';
import { CheckIcon } from './icons/CheckIcon';
import { XMarkIcon } from './icons/XMarkIcon';
import { TrophyIcon } from './icons/TrophyIcon';

interface ResultScreenProps {
  section: Section;
  userAnswers: UserAnswer[];
  score: number;
  onBackToHome: () => void;
}

const getProficiencyLevel = (score: number) => {
  if (score >= 90) return { level: 'マスター 🏆', color: 'text-amber-400', message: '素晴らしい！実務プロジェクトへの参加も視野に入れましょう。' };
  if (score >= 80) return { level: '上級者 🥇', color: 'text-yellow-400', message: '高得点です！インターンなどへの応募を推奨します。' };
  if (score >= 70) return { level: '中級者 🥈', color: 'text-slate-100', message: '良い調子です！特定分野の深掘り学習でさらに実力アップ。' };
  if (score >= 60) return { level: '初級者 🥉', color: 'text-orange-400', message: '基礎はできています。継続的な学習で固めていきましょう。' };
  return { level: '要復習 📖', color: 'text-red-400', message: '間違えた箇所を重点的に復習し、再挑戦しましょう。' };
};


const ResultScreen: React.FC<ResultScreenProps> = ({ section, userAnswers, score, onBackToHome }) => {
  const proficiency = getProficiencyLevel(score);

  return (
    <div className="w-full max-w-4xl mx-auto p-4 sm:p-8 bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-2xl border border-slate-700 animate-fade-in">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-100 mb-2">{section.emoji} {section.title} - 結果</h2>
        <div className="flex items-center justify-center gap-4 mt-4">
            <TrophyIcon className={`w-16 h-16 ${proficiency.color}`} />
            <div>
                 <p className={`text-5xl font-bold ${proficiency.color}`}>{score}<span className="text-3xl">%</span></p>
                 <p className={`text-xl font-semibold mt-1 ${proficiency.color}`}>{proficiency.level}</p>
            </div>
        </div>
        <p className="mt-4 text-slate-300">{proficiency.message}</p>
      </div>

      <div className="space-y-6">
        {section.questions.map((question, index) => {
          const userAnswer = userAnswers.find(a => a.questionId === question.id);
          const userAnsSet = new Set(userAnswer?.answers);
          const correctAnsSet = new Set(question.correctAnswer);
          const isCorrect = userAnsSet.size === correctAnsSet.size && [...userAnsSet].every(ans => correctAnsSet.has(ans));
          
          return (
            <div key={question.id} className="bg-slate-800 p-5 rounded-lg border border-slate-700">
              <div className="flex justify-between items-start">
                  <p className="font-semibold text-lg text-slate-100 flex-1 pr-4">{index + 1}. {question.question}</p>
                   {isCorrect ? (
                      <div className="flex-shrink-0 flex items-center gap-2 text-emerald-400 font-bold">
                        <CheckIcon className="w-6 h-6" />
                        <span>正解</span>
                      </div>
                    ) : (
                      <div className="flex-shrink-0 flex items-center gap-2 text-red-400 font-bold">
                        <XMarkIcon className="w-6 h-6" />
                        <span>不正解</span>
                      </div>
                    )}
              </div>
              <div className="mt-4 space-y-2 text-sm">
                {question.options.map(option => {
                  const isUserAnswer = userAnsSet.has(option);
                  const isCorrectAnswer = correctAnsSet.has(option);
                  let optionClass = 'border-slate-600';
                  let icon = null;

                  if(isCorrectAnswer) {
                      optionClass = 'border-emerald-500 bg-emerald-900/30';
                      icon = <CheckIcon className="w-4 h-4 text-emerald-400" />
                  }
                  if(isUserAnswer && !isCorrectAnswer) {
                      optionClass = 'border-red-500 bg-red-900/30';
                      icon = <XMarkIcon className="w-4 h-4 text-red-400" />
                  }

                  return (
                    <div key={option} className={`flex items-center gap-3 p-2 rounded border ${optionClass}`}>
                        <div className="w-5">{icon}</div>
                        <span>{option}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 p-3 bg-slate-900/50 rounded-md">
                <p className="font-bold text-cyan-400">📝 解説</p>
                <p className="text-slate-300 mt-1">{question.explanation}</p>
              </div>
            </div>
          );
        })}
      </div>

      <button
        onClick={onBackToHome}
        className="mt-8 w-full py-3 px-6 bg-cyan-600 text-white font-bold text-lg rounded-lg shadow-md hover:bg-cyan-500 transition-all duration-300"
      >
        ホームに戻る
      </button>
    </div>
  );
};

export default ResultScreen;