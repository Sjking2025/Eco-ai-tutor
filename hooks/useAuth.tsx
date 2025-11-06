import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import type { User } from '../types';

interface AuthContextType {
  user: User | null;
  signIn: (email: string, pass: string) => Promise<void>;
  signUp: (name: string, email: string, pass: string) => Promise<void>;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USER_STORAGE_KEY = 'ecoTutorUser';

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const storedUser = window.localStorage.getItem(USER_STORAGE_KEY);
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
      window.localStorage.removeItem(USER_STORAGE_KEY);
    }
  }, []);

  const signIn = async (email: string, pass: string): Promise<void> => {
    // This is a mock sign-in. In a real app, you would make an API call.
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Simulate incorrect password
    if (email === 'test@example.com' && pass !== 'password123') {
        throw new Error('Invalid email or password. Please try again.');
    }
    
    const mockUser: User = { name: 'Eco Warrior', email: email };
    setUser(mockUser);
    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(mockUser));
  };

  const signUp = async (name: string, email: string, pass: string): Promise<void> => {
    // This is a mock sign-up with validation.
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    if (!name.trim()) {
      throw new Error('Name cannot be empty.');
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
      throw new Error('Please enter a valid email address.');
    }
    if (pass.length < 8) {
      throw new Error('Password must be at least 8 characters long.');
    }

    const newUser: User = { name, email };
    setUser(newUser);
    window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(newUser));
  };

  const signOut = () => {
    if (user) {
      // Clear all user-specific data from localStorage
      window.localStorage.removeItem(`completedCourses_${user.email}`);
      window.localStorage.removeItem(`completedQuizzes_${user.email}`);
      window.localStorage.removeItem(`videoProgress_${user.email}`);
      window.localStorage.removeItem(`completedActions_${user.email}`);
      window.localStorage.removeItem(`quizAnswers_${user.email}`);
      window.localStorage.removeItem(`gamificationPoints_${user.email}`);
    }
    
    // Clear the user session itself
    setUser(null);
    window.localStorage.removeItem(USER_STORAGE_KEY);
  };
  
  const value = { user, signIn, signUp, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};