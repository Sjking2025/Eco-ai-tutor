import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { useGamification } from './useGamification';
import { GAMIFICATION_POINTS } from '../constants';
import type { User } from '../types';

const BASE_STORAGE_KEY = 'completedQuizzes';
const getStorageKey = (user: User | null) => user ? `${BASE_STORAGE_KEY}_${user.email}` : null;

const getCompletedQuizzesFromStorage = (key: string | null): Set<number> => {
  if (!key) return new Set<number>();
  try {
    const item = window.localStorage.getItem(key);
    return item ? new Set<number>(JSON.parse(item)) : new Set<number>();
  } catch (error) {
    console.error("Error reading from localStorage", error);
    return new Set<number>();
  }
};

const setCompletedQuizzesInStorage = (ids: Set<number>, key: string | null) => {
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(Array.from(ids)));
  } catch (error) {
    console.error("Error writing to localStorage", error);
  }
};

export const useQuizCompletion = () => {
  const { user } = useAuth();
  const { addPoints } = useGamification();
  const [completedQuizzes, setCompletedQuizzes] = useState<Set<number>>(new Set<number>());
  
  useEffect(() => {
    const storageKey = getStorageKey(user);
    setCompletedQuizzes(getCompletedQuizzesFromStorage(storageKey));
  }, [user]);

  const markQuizAsComplete = useCallback((courseId: number) => {
    const storageKey = getStorageKey(user);
    if (!storageKey) return; // Fail silently, as user is already taking quiz

    setCompletedQuizzes(prevCompleted => {
      if (prevCompleted.has(courseId)) {
        return prevCompleted; // Already passed, do nothing
      }
      const newCompleted = new Set<number>(prevCompleted);
      newCompleted.add(courseId);
      addPoints(GAMIFICATION_POINTS.QUIZ);
      setCompletedQuizzesInStorage(newCompleted, storageKey);
      return newCompleted;
    });
  }, [user, addPoints]);

  return { completedQuizzes, markQuizAsComplete };
};