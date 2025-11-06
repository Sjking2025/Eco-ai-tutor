import React, { createContext, useState, useContext, useEffect, ReactNode, useCallback } from 'react';
import { useAuth } from './useAuth';
import type { User, GamificationLevel } from '../types';
import { GAMIFICATION_LEVELS } from '../constants';

interface GamificationContextType {
  points: number;
  level: GamificationLevel;
  addPoints: (amount: number) => void;
}

const GamificationContext = createContext<GamificationContextType | undefined>(undefined);

const BASE_STORAGE_KEY = 'gamificationPoints';
const getStorageKey = (user: User | null) => user ? `${BASE_STORAGE_KEY}_${user.email}` : null;

const getPointsFromStorage = (key: string | null): number => {
    if (!key) return 0;
    try {
        const item = window.localStorage.getItem(key);
        return item ? parseInt(item, 10) : 0;
    } catch (error) {
        console.error("Error reading points from localStorage", error);
        return 0;
    }
}

const setPointsInStorage = (points: number, key: string | null) => {
    if (!key) return;
    try {
        window.localStorage.setItem(key, points.toString());
    } catch (error) {
        console.error("Error writing points to localStorage", error);
    }
}

const getLevelForPoints = (points: number): GamificationLevel => {
    return [...GAMIFICATION_LEVELS].reverse().find(l => points >= l.minPoints) || GAMIFICATION_LEVELS[0];
}

export const GamificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [points, setPoints] = useState<number>(0);
  const [level, setLevel] = useState<GamificationLevel>(GAMIFICATION_LEVELS[0]);

  useEffect(() => {
    const storageKey = getStorageKey(user);
    const storedPoints = getPointsFromStorage(storageKey);
    setPoints(storedPoints);
    setLevel(getLevelForPoints(storedPoints));
  }, [user]);

  const addPoints = useCallback((amount: number) => {
    if (!user) return; // Don't add points if not logged in
    
    setPoints(prevPoints => {
        const newPoints = prevPoints + amount;
        const storageKey = getStorageKey(user);
        setPointsInStorage(newPoints, storageKey);
        setLevel(getLevelForPoints(newPoints));
        return newPoints;
    });
  }, [user]);
  
  const value = { points, level, addPoints };

  // FIX: Replaced JSX with React.createElement to be compatible with a .ts file extension.
  return React.createElement(GamificationContext.Provider, { value }, children);
};

export const useGamification = (): GamificationContextType => {
  const context = useContext(GamificationContext);
  if (context === undefined) {
    throw new Error('useGamification must be used within a GamificationProvider');
  }
  return context;
};
