import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import { useGamification } from './useGamification';
import { GAMIFICATION_POINTS } from '../constants';
import type { User } from '../types';

const BASE_STORAGE_KEY = 'completedActions';
const getStorageKey = (user: User | null) => user ? `${BASE_STORAGE_KEY}_${user.email}` : null;

const getCompletedActionsFromStorage = (key: string | null): Set<number> => {
  if (!key) return new Set<number>();
  try {
    const item = window.localStorage.getItem(key);
    return item ? new Set<number>(JSON.parse(item)) : new Set<number>();
  } catch (error) {
    console.error("Error reading from localStorage", error);
    return new Set<number>();
  }
};

const setCompletedActionsInStorage = (ids: Set<number>, key: string | null) => {
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(Array.from(ids)));
  } catch (error) {
    console.error("Error writing to localStorage", error);
  }
};

export const useActionCompletion = () => {
  const { user } = useAuth();
  const { addPoints } = useGamification();
  const [completedActions, setCompletedActions] = useState<Set<number>>(new Set<number>());
  
  useEffect(() => {
    const storageKey = getStorageKey(user);
    setCompletedActions(getCompletedActionsFromStorage(storageKey));
  }, [user]);

  const toggleActionCompletion = useCallback((actionId: number) => {
    const storageKey = getStorageKey(user);
    if (!storageKey) return;

    setCompletedActions(prevCompleted => {
      const newCompleted = new Set<number>(prevCompleted);
      if (newCompleted.has(actionId)) {
        newCompleted.delete(actionId);
      } else {
        newCompleted.add(actionId);
        // Only add points when completing an action, not un-completing
        addPoints(GAMIFICATION_POINTS.ACTION);
      }
      setCompletedActionsInStorage(newCompleted, storageKey);
      return newCompleted;
    });
  }, [user, addPoints]);

  return { completedActions, toggleActionCompletion };
};