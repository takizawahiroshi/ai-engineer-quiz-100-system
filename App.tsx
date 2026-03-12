
import React, { useState, useCallback } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { quizSections } from './data/quizData';
import type { Section, UserAnswer } from './types';

type AppState = 'welcome' | 'quiz' | 'results';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [currentSection, setCurrentSection] = useState<Section | null>(null);
  const [completedSections, setCompletedSections] = useState<Record<number, { score: number }>>({});
  const [lastQuizResults, setLastQuizResults] = useState<{ userAnswers: UserAnswer[], score: number } | null>(null);

  const handleStartQuiz = useCallback((section: Section) => {
    setCurrentSection(section);
    setAppState('quiz');
  }, []);

  const handleQuizComplete = useCallback((userAnswers: UserAnswer[], score: number) => {
    if (currentSection) {
      setCompletedSections(prev => ({
        ...prev,
        [currentSection.id]: { score },
      }));
      setLastQuizResults({ userAnswers, score });
      setAppState('results');
    }
  }, [currentSection]);

  const handleBackToHome = useCallback(() => {
    setCurrentSection(null);
    setLastQuizResults(null);
    setAppState('welcome');
  }, []);

  const renderContent = () => {
    switch (appState) {
      case 'quiz':
        return currentSection && <QuizScreen section={currentSection} onQuizComplete={handleQuizComplete} />;
      case 'results':
        return currentSection && lastQuizResults && (
          <ResultScreen
            section={currentSection}
            userAnswers={lastQuizResults.userAnswers}
            score={lastQuizResults.score}
            onBackToHome={handleBackToHome}
          />
        );
      case 'welcome':
      default:
        return (
          <WelcomeScreen
            sections={quizSections}
            completedSections={completedSections}
            onStartQuiz={handleStartQuiz}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <main className="w-full max-w-5xl">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
