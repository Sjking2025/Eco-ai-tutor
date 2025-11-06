import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useGamification } from '../hooks/useGamification';
import { useActionCompletion } from '../hooks/useActionCompletion';
import { useCourseCompletion } from '../hooks/useCourseCompletion';
import { useQuizCompletion } from '../hooks/useQuizCompletion';
import { getEcoTipOfTheDay } from '../services/geminiService';
import { COURSES, BADGES, LEARNING_BADGES, QUIZ_BADGES, INITIAL_ECO_ACTIONS } from '../constants';

const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const { level, points } = useGamification();
    const [tip, setTip] = useState('');
    const [isLoadingTip, setIsLoadingTip] = useState(true);

    const { completedActions } = useActionCompletion();
    const { completedCourses } = useCourseCompletion();
    const { completedQuizzes } = useQuizCompletion();

    useEffect(() => {
        const fetchTip = async () => {
            setIsLoadingTip(true);
            const dailyTip = await getEcoTipOfTheDay();
            setTip(dailyTip);
            setIsLoadingTip(false);
        };
        fetchTip();
    }, []);

    const nextCourse = useMemo(() => COURSES.find(c => !completedCourses.has(c.id)), [completedCourses]);
    
    const topActionBadge = useMemo(() => [...BADGES].reverse().find(b => completedActions.size >= b.threshold), [completedActions]);
    const topLearningBadge = useMemo(() => [...LEARNING_BADGES].reverse().find(b => completedCourses.size >= b.threshold), [completedCourses]);
    const topQuizBadge = useMemo(() => [...QUIZ_BADGES].reverse().find(b => completedQuizzes.size >= b.threshold), [completedQuizzes]);

    const topBadges = [topActionBadge, topLearningBadge, topQuizBadge].filter(Boolean);

    const actionProgress = (completedActions.size / INITIAL_ECO_ACTIONS.length) * 100;

    return (
        <div className="max-w-7xl mx-auto animate-fade-in">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 mb-8 transition-colors duration-300">
                <h1 className="text-3xl font-bold text-green-800 dark:text-green-300">Welcome back, {user?.name}!</h1>
                <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-2 text-lg font-semibold text-green-700 dark:text-green-300 bg-green-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                        <div className="w-8 h-8 flex items-center justify-center">{level.icon}</div>
                        <span>{level.name}</span>
                    </div>
                    <div className="text-lg font-semibold text-gray-600 dark:text-gray-400">{points} Points</div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Tip of the day */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 flex flex-col transition-colors duration-300">
                    <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-3">Tip of the Day</h3>
                    <div className="flex-grow flex items-center justify-center text-center">
                    {isLoadingTip ? (
                        <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-5/6 animate-pulse"></div>
                    ) : (
                        <p className="text-lg text-gray-700 dark:text-gray-300 italic">"{tip}"</p>
                    )}
                    </div>
                </div>

                {/* Continue Learning */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-colors duration-300">
                    <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-3">Continue Your Journey</h3>
                    {nextCourse ? (
                        <Link to={`/courses/${nextCourse.id}`} className="group">
                            <img src={nextCourse.imageUrl} alt={nextCourse.title} className="w-full h-32 object-cover rounded-lg mb-3" />
                            <h4 className="font-bold text-gray-800 dark:text-gray-200 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">{nextCourse.title}</h4>
                            <p className="text-sm text-green-600 dark:text-green-400 font-semibold group-hover:translate-x-1 transition-transform duration-300 ease-in-out">Start Learning &rarr;</p>
                        </Link>
                    ) : (
                        <p className="text-center text-gray-600 dark:text-gray-400">Congratulations! You've completed all available courses!</p>
                    )}
                </div>

                {/* Daily Actions */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-colors duration-300">
                    <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-3">Daily Actions Progress</h3>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
                        <div className="bg-green-500 h-4 rounded-full" style={{ width: `${actionProgress}%` }}></div>
                    </div>
                    <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">{completedActions.size} of {INITIAL_ECO_ACTIONS.length} actions completed</p>
                    <Link to="/tracker" className="mt-4 block text-center w-full bg-green-600 text-white font-semibold py-2 rounded-full hover:bg-green-700 transition-colors">
                        Go to Tracker
                    </Link>
                </div>

                 {/* Top Badges */}
                <div className="md:col-span-2 lg:col-span-3 bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 transition-colors duration-300">
                    <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-4 text-center">Your Top Badges</h3>
                    {topBadges.length > 0 ? (
                        <div className="flex justify-center flex-wrap gap-8">
                            {topBadges.map((badge) => badge && (
                                <div key={badge.id} className="text-center" title={badge.name}>
                                    <div className="w-20 h-20 bg-green-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 mx-auto">
                                        {badge.icon}
                                    </div>
                                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mt-2">{badge.name}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                         <div className="text-center py-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                            <p className="text-gray-500 dark:text-gray-400">Start completing actions and courses to earn badges!</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
