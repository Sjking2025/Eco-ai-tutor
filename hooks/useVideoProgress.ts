import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './useAuth';
import type { User } from '../types';

const BASE_STORAGE_KEY = 'videoProgress';
const getStorageKey = (user: User | null) => user ? `${BASE_STORAGE_KEY}_${user.email}` : null;

type ProgressData = { [courseId: number]: number };

const getProgressFromStorage = (user: User | null): ProgressData => {
  const key = getStorageKey(user);
  if (!key) return {};
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : {};
  } catch (error) {
    console.error("Error reading from localStorage", error);
    return {};
  }
};

const setProgressInStorage = (data: ProgressData, user: User | null) => {
  const key = getStorageKey(user);
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error("Error writing to localStorage", error);
  }
};

export const useAllVideoProgress = () => {
    const { user } = useAuth();
    const [allVideoProgress, setAllVideoProgress] = useState<ProgressData>({});

    useEffect(() => {
        setAllVideoProgress(getProgressFromStorage(user));
    }, [user]);

    return { allVideoProgress };
}

export const useVideoProgress = (courseId: number) => {
  const { user } = useAuth();
  const [progress, setProgressState] = useState<number>(0);
  
  useEffect(() => {
    const allProgress = getProgressFromStorage(user);
    setProgressState(allProgress[courseId] || 0);
  }, [courseId, user]);

  const setProgress = useCallback((newProgress: number) => {
    if (!user) return; // Don't save progress if not logged in
    setProgressState(newProgress);
    const allProgress = getProgressFromStorage(user);
    allProgress[courseId] = newProgress;
    setProgressInStorage(allProgress, user);
  }, [courseId, user]);

  return { progress, setProgress };
};