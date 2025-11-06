import React, { useState, useMemo } from 'react';
import type { QuizQuestion } from '../types';
import { useQuizCompletion } from '../hooks/useQuizCompletion';
import { useQuizAnswers } from '../hooks/useQuizAnswers';
import { TrophyIcon } from './icons/BadgeIcons';

interface QuizProps {
  courseId: number;
  questions: QuizQuestion[];
  description: string;
}

const PASS_THRESHOLD = 0.7; // 70% to pass

const Quiz: React.FC<QuizProps> = ({ courseId, questions, description }) => {
  const { completedQuizzes, markQuizAsComplete } = useQuizCompletion();
  const { selectedAnswers, saveAnswers, clearAnswers } = useQuizAnswers(courseId, questions.length);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  
  const isQuizCompleted = useMemo(() => completedQuizzes.has(courseId), [completedQuizzes, courseId]);

  const score = useMemo(() => {
    if (!isSubmitted) return 0;
    return questions.reduce((total, question, index) => {
      return total + (selectedAnswers[index] === question.correctAnswerIndex ? 1 : 0);
    }, 0);
  }, [isSubmitted, questions, selectedAnswers]);
  
  const scorePercentage = useMemo(() => (score / questions.length) * 100, [score, questions.length]);
  const hasPassed = useMemo(() => score / questions.length >= PASS_THRESHOLD, [score, questions.length]);

  const handleSelectAnswer = (optionIndex: number) => {
    if (isSubmitted) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    saveAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswers.includes(null)) {
        alert("Please answer all questions before submitting.");
        return;
    }
    setIsSubmitted(true);
    if (score / questions.length >= PASS_THRESHOLD) {
        markQuizAsComplete(courseId);
    }
  };

  const handleRetry = () => {
    setIsSubmitted(false);
    setCurrentQuestionIndex(0);
    clearAnswers();
  };

  if (isQuizCompleted && !isSubmitted) {
    return (
        <div className="text-center p-6 bg-green-50 dark:bg-green-900/40 border-2 border-dashed border-green-300 dark:border-green-800 rounded-xl">
             <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                <TrophyIcon />
            </div>
            <h3 className="text-2xl font-bold text-green-800 dark:text-green-300 mt-4">Quiz Passed!</h3>
            <p className="text-gray-600 dark:text-gray-400 mt-1">You've already mastered this topic. Well done!</p>
        </div>
    );
  }
  
  if (!quizStarted) {
    const hasProgress = selectedAnswers.some(ans => ans !== null);
    return (
        <div className="p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-700 text-center animate-fade-in transition-colors duration-300">
            <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-2">Test Your Knowledge</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-lg mx-auto">{description}</p>
            <button
                onClick={() => setQuizStarted(true)}
                className="px-8 py-3 font-semibold text-white bg-green-600 rounded-full hover:bg-green-700 transition-colors"
            >
                {hasProgress ? 'Continue Quiz' : 'Start Quiz'}
            </button>
        </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-200 dark:border-gray-700 transition-colors duration-300">
      <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-4 text-center">Test Your Knowledge</h3>
      
      {!isSubmitted ? (
        <>
          <div className="text-center mb-4 text-sm font-semibold text-gray-500 dark:text-gray-400">
            Question {currentQuestionIndex + 1} of {questions.length}
          </div>
          <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-6 text-center">{currentQuestion.question}</p>
          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelectAnswer(index)}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedAnswers[currentQuestionIndex] === index
                    ? 'bg-blue-100 dark:bg-blue-900/60 border-blue-500 text-blue-800 dark:text-blue-200 font-semibold'
                    : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="flex justify-between mt-8">
            <button onClick={handleBack} disabled={currentQuestionIndex === 0} className="px-6 py-2 font-semibold text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 rounded-full hover:bg-gray-100 dark:hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed">Back</button>
            {currentQuestionIndex === questions.length - 1 ? (
              <button onClick={handleSubmit} disabled={selectedAnswers.includes(null)} className="px-6 py-2 font-semibold text-white bg-green-600 rounded-full hover:bg-green-700 disabled:bg-green-300">Submit</button>
            ) : (
              <button onClick={handleNext} disabled={selectedAnswers[currentQuestionIndex] === null} className="px-6 py-2 font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700 disabled:bg-blue-300">Next</button>
            )}
          </div>
        </>
      ) : (
        <div className="text-center animate-fade-in">
            {hasPassed ? (
                 <div className="w-16 h-16 mx-auto bg-green-100 dark:bg-gray-600 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 animate-pop-in">
                    <TrophyIcon />
                </div>
            ) : (
                 <div className="w-16 h-16 mx-auto bg-red-100 dark:bg-gray-600 rounded-full flex items-center justify-center text-red-600 dark:text-red-400 animate-pop-in">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                </div>
            )}
           
          <h4 className={`text-2xl font-bold mt-4 ${hasPassed ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300'}`}>
            {hasPassed ? 'Congratulations, you passed!' : 'Needs a little more study!'}
          </h4>
          <p className="text-gray-600 dark:text-gray-400 mt-2">You scored {score} out of {questions.length} ({scorePercentage.toFixed(0)}%)</p>
          <button onClick={handleRetry} className="mt-6 px-8 py-2 font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700">
            {hasPassed ? 'Review Quiz' : 'Try Again'}
          </button>
        </div>
      )}
    </div>
  );
};

export default Quiz;
