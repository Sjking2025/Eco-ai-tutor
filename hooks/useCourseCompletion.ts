import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { useGamification } from './useGamification';
import { GAMIFICATION_POINTS } from '../constants';
import type { User } from '../types';

const BASE_STORAGE_KEY = 'completedCourses';
const getStorageKey = (user: User | null) => user ? `${BASE_STORAGE_KEY}_${user.email}` : null;

// Helper function to get data from localStorage
const getCompletedCoursesFromStorage = (key: string | null): Set<number> => {
  if (!key) return new Set<number>();
  try {
    const item = window.localStorage.getItem(key);
    return item ? new Set<number>(JSON.parse(item)) : new Set<number>();
  } catch (error) {
    console.error("Error reading from localStorage", error);
    return new Set<number>();
  }
};

// Helper function to set data in localStorage
const setCompletedCoursesInStorage = (ids: Set<number>, key: string | null) => {
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(Array.from(ids)));
  } catch (error) {
    console.error("Error writing to localStorage", error);
  }
};


export const useCourseCompletion = () => {
  const { user } = useAuth();
  const { addPoints } = useGamification();
  const [completedCourses, setCompletedCourses] = useState<Set<number>>(new Set<number>());
  
  useEffect(() => {
    const storageKey = getStorageKey(user);
    setCompletedCourses(getCompletedCoursesFromStorage(storageKey));
  }, [user]);

  const markAsComplete = useCallback((courseId: number) => {
    const storageKey = getStorageKey(user);
    if (!storageKey) {
        alert("Please sign in to save your progress!");
        return;
    };

    setCompletedCourses(prevCompleted => {
      if (prevCompleted.has(courseId)) {
        return prevCompleted; // Already completed, do nothing
      }
      const newCompleted = new Set<number>(prevCompleted);
      newCompleted.add(courseId);
      addPoints(GAMIFICATION_POINTS.COURSE);
      setCompletedCoursesInStorage(newCompleted, storageKey);
      return newCompleted;
    });
  }, [user, addPoints]);

  return { completedCourses, markAsComplete };
};