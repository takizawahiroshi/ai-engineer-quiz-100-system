import React from 'react';
import type { Section } from '../types';
import { TrophyIcon } from './icons/TrophyIcon';
import { CheckIcon } from './icons/CheckIcon';

interface WelcomeScreenProps {
  sections: Section[];
  completedSections: Record<number, { score: number }>;
  onStartQuiz: (section: Section) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ sections, completedSections, onStartQuiz }) => {
  const isOverviewPassed = (completedSections[0]?.score ?? 0) >= 80;

  return (
    <div className="flex flex-col items-center text-center animate-fade-in">
      <TrophyIcon className="w-24 h-24 text-amber-400" />
      <h1 className="text-4xl sm:text-5xl font-bold mt-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
        AIエンジニアクイズシステム
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-300">
        AIエンジニアになるための知識を体系的に学び、あなたのスキルを試しましょう。
        まずは「概観編」から始めてください。正答率80%以上で他のセクションが解放されます。
      </p>

      <div className="mt-10 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sections.map(section => {
          const isCompleted = section.id in completedSections;
          const score = completedSections[section.id]?.score;
          const isLocked = section.id !== 0 && !isOverviewPassed;

          return (
            <div
              key={section.id}
              className={`
                bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-slate-700
                flex flex-col text-left transition-all duration-300
                ${isLocked ? 'opacity-50 cursor-not-allowed' : 'hover:border-cyan-400 hover:scale-105 cursor-pointer'}
              `}
              onClick={() => !isLocked && onStartQuiz(section)}
            >
              <div className="flex justify-between items-start">
                <h2 className="text-2xl font-bold text-slate-100">
                  <span className="mr-3">{section.emoji}</span>
                  {section.title}
                </h2>
                {isCompleted && (
                  <div className="flex items-center gap-1 text-emerald-400 bg-emerald-900/50 px-2 py-1 rounded-full text-sm font-semibold">
                    <CheckIcon className="w-4 h-4" />
                    <span>{score}%</span>
                  </div>
                )}
              </div>
              <p className="mt-2 text-slate-400 flex-grow">{section.description}</p>
              <div className="mt-4 text-sm text-slate-500">
                <span>{section.questionCount}問</span>
                <span className="mx-2">·</span>
                <span>{section.timeLimitMinutes}分</span>
              </div>
              {isLocked && <div className="absolute inset-0 bg-slate-900/30 rounded-2xl flex items-center justify-center font-bold text-slate-200">LOCKED</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WelcomeScreen;