import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import type { User } from '../types';

const BASE_STORAGE_KEY = 'quizAnswers';
const getStorageKey = (user: User | null) => user ? `${BASE_STORAGE_KEY}_${user.email}` : null;

type AnswerData = { [courseId: number]: (number | null)[] };

const getAnswersFromStorage = (user: User | null): AnswerData => {
  const key = getStorageKey(user);
  if (!key) return {};
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : {};
  } catch (error) {
    console.error("Error reading quiz answers from localStorage", error);
    return {};
  }
};

const setAnswersInStorage = (data: AnswerData, user: User | null) => {
  const key = getStorageKey(user);
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error("Error writing quiz answers to localStorage", error);
  }
};

export const useQuizAnswers = (courseId: number, numQuestions: number) => {
  const { user } = useAuth();
  const [selectedAnswers, setSelectedAnswersState] = useState<(number | null)[]>(
    () => new Array(numQuestions).fill(null)
  );

  useEffect(() => {
    if (!user) {
        // If user logs out, clear the answers
        setSelectedAnswersState(new Array(numQuestions).fill(null));
        return;
    };
    
    const allAnswers = getAnswersFromStorage(user);
    const savedAnswers = allAnswers[courseId];
    if (savedAnswers && savedAnswers.length === numQuestions) {
      setSelectedAnswersState(savedAnswers);
    } else {
      setSelectedAnswersState(new Array(numQuestions).fill(null));
    }
  }, [courseId, user, numQuestions]);

  const saveAnswers = useCallback((newAnswers: (number | null)[]) => {
    if (!user) return;
    setSelectedAnswersState(newAnswers);
    
    const allAnswers = getAnswersFromStorage(user);
    allAnswers[courseId] = newAnswers;
    setAnswersInStorage(allAnswers, user);
  }, [courseId, user]);

  const clearAnswers = useCallback(() => {
    if (!user) return;
    const newAnswers = new Array(numQuestions).fill(null);
    setSelectedAnswersState(newAnswers);

    const allAnswers = getAnswersFromStorage(user);
    delete allAnswers[courseId];
    setAnswersInStorage(allAnswers, user);
  }, [courseId, user, numQuestions]);

  return { selectedAnswers, saveAnswers, clearAnswers };
};