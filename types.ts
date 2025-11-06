import type { JSX } from 'react';

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  isError?: boolean;
}

export interface EcoAction {
  id: number;
  text: string;
  completed: boolean;
}

export interface Badge {
  id: number;
  name: string;
  icon: JSX.Element;
  threshold: number;
}

export interface CarbonFootprintInput {
  transportation: {
    carDistance: number;
    carFuelType: 'petrol' | 'diesel' | 'hybrid' | 'electric';
    publicTransportDistance: number;
    flightsShort: number; // hours per year
    flightsLong: number; // hours per year
  };
  household: {
    electricityKwh: number;
    electricitySource: 'grid-default' | 'grid-renewable' | 'solar-panels';
    heatingSource: 'natural-gas' | 'heating-oil' | 'electric' | 'heat-pump';
  };
  diet: 'vegan' | 'vegetarian' | 'pescatarian' | 'average' | 'meat-heavy';
  waste: number;
}


export interface CarbonFootprintSuggestion {
  title: string;
  description: string;
}

export interface CarbonFootprintBreakdown {
  transportation: number;
  household: number;
  diet_waste: number;
}

export interface CarbonFootprintResult {
  footprint: number;
  assessment: string;
  suggestions: CarbonFootprintSuggestion[];
  breakdown: CarbonFootprintBreakdown;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface Course {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  duration: string;
  summary: string;
  keyPoints: string[];
  videoUrl: string;
  quiz: QuizQuestion[];
  quizDescription: string;
}

export interface User {
  name: string;
  email: string;
}

export interface GamificationLevel {
    name: string;
    minPoints: number;
    icon: JSX.Element;
}