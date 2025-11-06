import React from 'react';
import type { EcoAction, Badge, Course, GamificationLevel } from './types';
import { LeafIcon, SproutIcon, TreeIcon, BookIcon, MortarBoardIcon, BrainIcon, MedalIcon, TrophyIcon, StarIcon } from './components/icons/BadgeIcons';

export const INITIAL_ECO_ACTIONS: EcoAction[] = [
  { id: 1, text: 'Used a reusable water bottle', completed: false },
  { id: 2, text: 'Turned off lights when leaving a room', completed: false },
  { id: 3, text: 'Sorted recycling correctly', completed: false },
  { id: 4, text: 'Chose a plant-based meal', completed: false },
  { id: 5, text: 'Walked or biked for a short trip', completed: false },
  { id: 6, text: 'Unplugged electronics not in use', completed: false },
  { id: 7, text: 'Used a reusable shopping bag', completed: false },
  { id: 8, text: 'Took a shorter shower', completed: false },
];

export const BADGES: Badge[] = [
    { id: 1, name: 'Eco-Sprout', icon: <SproutIcon />, threshold: 2 },
    { id: 2, name: 'Green Guardian', icon: <LeafIcon />, threshold: 5 },
    { id: 3, name: 'Planet Protector', icon: <TreeIcon />, threshold: 8 },
];

export const LEARNING_BADGES: Badge[] = [
    { id: 1, name: 'Curious Learner', icon: <BookIcon />, threshold: 1 },
    { id: 2, name: 'Knowledge Seeker', icon: <MortarBoardIcon />, threshold: 3 },
    { id: 3, name: 'Eco Scholar', icon: <BrainIcon />, threshold: 6 },
];

export const QUIZ_BADGES: Badge[] = [
    { id: 1, name: 'Quiz Novice', icon: <MedalIcon />, threshold: 1 },
    { id: 2, name: 'Quiz Champion', icon: <TrophyIcon />, threshold: 3 },
    { id: 3, name: 'Quiz Master', icon: <StarIcon />, threshold: 6 },
];

export const GAMIFICATION_POINTS = {
  ACTION: 10,
  COURSE: 50,
  QUIZ: 30,
};

export const GAMIFICATION_LEVELS: GamificationLevel[] = [
  { name: 'Eco-Sprout', minPoints: 0, icon: <SproutIcon /> },
  { name: 'Green Guardian', minPoints: 100, icon: <LeafIcon /> },
  { name: 'Planet Protector', minPoints: 300, icon: <TreeIcon /> },
  { name: 'Eco Scholar', minPoints: 750, icon: <BrainIcon /> },
  { name: 'Guardian of Gaia', minPoints: 1500, icon: <StarIcon /> },
];


export const COURSES: Course[] = [
  {
    id: 1,
    title: 'Renewable Energy 101',
    description: 'Discover the power of wind, solar, and hydro energy and how they are changing the world.',
    imageUrl: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=2070&auto=format&fit=crop',
    duration: '15 min',
    summary: 'This module provides a comprehensive overview of renewable energy sources. You will learn the fundamental principles behind solar, wind, and hydroelectric power, explore their benefits in combating climate change, and understand the challenges and innovations shaping the future of clean energy.',
    keyPoints: [
      'Differences between renewable and non-renewable energy.',
      'How solar panels and wind turbines generate electricity.',
      'The role of renewable energy in reducing carbon emissions.',
      'Future trends and technological advancements in the sector.'
    ],
    videoUrl: 'https://www.youtube.com/embed/1kUE0BZtTRc',
    quizDescription: "Test your knowledge on the basics of renewable energy sources and their impact.",
    quiz: [
      { question: 'Which of these is NOT a renewable energy source?', options: ['Solar', 'Wind', 'Coal', 'Hydroelectric'], correctAnswerIndex: 2 },
      { question: 'How do solar panels generate electricity?', options: ['Using heat from the sun', 'The Photovoltaic Effect', 'Burning solar fuel', 'Using wind turbines'], correctAnswerIndex: 1 },
      { question: 'What is a major benefit of renewable energy?', options: ["It's more expensive", 'It produces high emissions', 'It reduces carbon emissions', "It's only available at night"], correctAnswerIndex: 2 },
    ],
  },
  {
    id: 2,
    title: 'The Journey of Plastic',
    description: 'Learn about the lifecycle of plastic, its impact on our oceans, and the circular economy.',
    imageUrl: 'https://images.unsplash.com/photo-1596733430263-91152a5a0d65?q=80&w=2070&auto=format&fit=crop',
    duration: '20 min',
    summary: 'Follow a piece of plastic from its creation to its disposal. This course sheds light on the global plastic pollution crisis, its devastating effects on marine ecosystems, and explores innovative solutions like the circular economy, recycling technologies, and biodegradable alternatives.',
    keyPoints: [
      'The history and chemistry of plastics.',
      'Understanding the Great Pacific Garbage Patch.',
      'What "circular economy" means for waste reduction.',
      'Simple ways to reduce your personal plastic consumption.'
    ],
    videoUrl: 'https://www.youtube.com/embed/HQTUWK7CM-Y',
    quizDescription: "How much do you know about plastic's lifecycle and the circular economy? Let's find out!",
    quiz: [
        { question: 'What is the "circular economy"?', options: ['A system of endless consumption', 'A model to eliminate waste and reuse resources', 'A new type of currency', 'A way to make plastic stronger'], correctAnswerIndex: 1 },
        { question: 'The Great Pacific Garbage Patch is primarily composed of what?', options: ['Natural seaweed', 'Sunken ships', 'Microplastics', 'Volcanic rock'], correctAnswerIndex: 2 },
        { question: 'Which is an effective way to reduce personal plastic consumption?', options: ['Using disposable plastic bags', 'Buying bottled water daily', 'Using a reusable water bottle', 'Throwing all plastic in the trash'], correctAnswerIndex: 2 },
    ],
  },
  {
    id: 3,
    title: 'Urban Gardening for Beginners',
    description: 'Start your own small garden on a balcony or windowsill to grow food and support biodiversity.',
    imageUrl: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=2070&auto=format&fit=crop',
    duration: '25 min',
    summary: 'You don\'t need a large backyard to be a gardener! This practical guide shows you how to start growing your own herbs, vegetables, and flowers in small urban spaces. Learn about container gardening, soil health, and how urban gardens contribute to local biodiversity and food security.',
    keyPoints: [
      'Choosing the right plants for your space and climate.',
      'The basics of potting, watering, and pest control.',
      'Benefits of composting kitchen scraps.',
      'How urban gardens support pollinators like bees.'
    ],
    videoUrl: 'https://www.youtube.com/embed/Zz_p_Jp_4aY',
    quizDescription: "Let's see if you've cultivated the key concepts of starting your own urban garden.",
    quiz: [
        { question: 'What is a key benefit of urban gardens?', options: ['They increase air pollution', 'They support local pollinators like bees', 'They require huge amounts of space', 'They only grow exotic fruit'], correctAnswerIndex: 1 },
        { question: 'What is composting?', options: ['A method for buying soil', 'Recycling kitchen scraps into fertilizer', 'A type of pest control spray', 'Planting seeds in a specific pattern'], correctAnswerIndex: 1 },
        { question: 'Which is most important when choosing plants for a balcony?', options: ['The color of the pot', 'The amount of sunlight the balcony gets', 'The brand of the seeds', 'The day of the week'], correctAnswerIndex: 1 },
    ],
  },
  {
    id: 4,
    title: 'Understanding Climate Change',
    description: 'A simple, visual guide to the science behind global warming and its effects on our planet.',
    imageUrl: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d42e2?q=80&w=2070&auto=format&fit=crop',
    duration: '18 min',
    summary: 'This module breaks down the complex science of climate change into easy-to-understand concepts. Using clear visuals and straightforward explanations, you will learn about the greenhouse effect, the sources of carbon emissions, and the observable impacts of global warming, from rising sea levels to extreme weather events.',
    keyPoints: [
      'The difference between weather and climate.',
      'What the greenhouse effect is and why it\'s accelerating.',
      'The main human activities driving climate change.',
      'An overview of international climate agreements.'
    ],
    videoUrl: 'https://www.youtube.com/embed/G4H1N_yXBiA',
    quizDescription: "Check your understanding of the core science behind climate change and global warming.",
    quiz: [
        { question: 'What is the greenhouse effect?', options: ['A process that cools the Earth', 'Gases in the atmosphere trapping heat', 'A new type of green building', 'How plants grow in a greenhouse'], correctAnswerIndex: 1 },
        { question: 'Which is a major human activity driving climate change?', options: ['Planting trees', 'Burning fossil fuels', 'Recycling', 'Using solar power'], correctAnswerIndex: 1 },
        { question: 'What is the difference between weather and climate?', options: ['There is no difference', 'Weather is short-term, climate is long-term', 'Climate is short-term, weather is long-term', 'Weather is only about temperature'], correctAnswerIndex: 1 },
    ],
  },
  {
    id: 5,
    title: 'The Importance of Bees',
    description: 'Explore the critical role pollinators like bees play in our ecosystem and what you can do to help them.',
    imageUrl: 'https://images.unsplash.com/photo-1560787313-5dff3307e257?q=80&w=1964&auto=format&fit=crop',
    duration: '12 min',
    summary: 'Discover why bees are one of the most important species on the planet. This course explores the process of pollination, its necessity for our food supply, the threats facing bee populations worldwide (like habitat loss and pesticides), and simple, effective actions you can take to protect these vital pollinators.',
    keyPoints: [
      'How pollination works and why it\'s crucial for food crops.',
      'The concept of "colony collapse disorder".',
      'How to create a bee-friendly garden with native plants.',
      'The importance of supporting local, sustainable beekeepers.'
    ],
    videoUrl: 'https://www.youtube.com/embed/JilYobQmtR8',
    quizDescription: "This short quiz will test your knowledge on why bees are so crucial to our ecosystem.",
    quiz: [
        { question: 'What is the primary role of bees in our ecosystem?', options: ['Producing honey', 'Pollinating plants', 'Stinging predators', 'Building large hives'], correctAnswerIndex: 1 },
        { question: '"Colony Collapse Disorder" refers to...', options: ['A beehive getting too big', 'The sudden disappearance of worker bees', 'A disease affecting queen bees only', "When bees can't produce honey"], correctAnswerIndex: 1 },
        { question: 'How can you create a bee-friendly garden?', options: ['Using strong pesticides', 'Planting only grass', 'Planting native, flowering plants', 'Removing all flowers'], correctAnswerIndex: 2 },
    ],
  },
  {
    id: 6,
    title: 'Fast Fashion & Its Footprint',
    description: 'Uncover the environmental and social costs of the fast fashion industry and learn about sustainable alternatives.',
    imageUrl: 'https://images.unsplash.com/photo-1470309864661-68328b2cd0a5?q=80&w=2070&auto=format&fit=crop',
    duration: '22 min',
    summary: 'Go behind the scenes of the fast fashion industry to understand its true environmental and social impact. This module examines the entire lifecycle of a garment, from water-intensive cotton farming to textile waste in landfills. You will also learn how to build a more sustainable wardrobe through thrifting, conscious brands, and proper clothing care.',
    keyPoints: [
      'The concept of "fast fashion" and its business model.',
      'The environmental impact of textile production and dyes.',
      'The social implications for garment workers.',
      'Practical tips for creating a sustainable and ethical wardrobe.'
    ],
    videoUrl: 'https://www.youtube.com/embed/tLfNUD0-8ts',
    quizDescription: "Are you ready to prove your expertise on the impacts of fast fashion and sustainable alternatives?",
    quiz: [
        { question: 'What is the main characteristic of "fast fashion"?', options: ['High-quality, long-lasting clothes', 'Rapid production of trendy, inexpensive clothing', 'Custom-made tailored suits', 'Clothing made only from recycled materials'], correctAnswerIndex: 1 },
        { question: 'What is a major environmental impact of textile production?', options: ['It purifies rivers', 'It uses very little water', 'It consumes large amounts of water and causes pollution', 'It reduces landfill waste'], correctAnswerIndex: 2 },
        { question: 'Which is a sustainable alternative to buying new fast fashion items?', options: ['Throwing away clothes after one use', 'Buying from a different brand every week', 'Thrifting or buying second-hand', 'Only buying polyester clothes'], correctAnswerIndex: 2 },
    ],
  },
];