
import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { EcoAction } from '../types';
import { INITIAL_ECO_ACTIONS, BADGES, LEARNING_BADGES, QUIZ_BADGES, COURSES } from '../constants';
import { useCourseCompletion } from '../hooks/useCourseCompletion';
import { useQuizCompletion } from '../hooks/useQuizCompletion';
import { useActionCompletion } from '../hooks/useActionCompletion';
import { useAuth } from '../hooks/useAuth';

const ActionTracker: React.FC = () => {
  const { user } = useAuth();
  const { completedActions, toggleActionCompletion } = useActionCompletion();
  const { completedCourses } = useCourseCompletion();
  const { completedQuizzes } = useQuizCompletion();
  const [showSignInMessage, setShowSignInMessage] = useState(false);

  const actions = useMemo(() => {
    return INITIAL_ECO_ACTIONS.map(action => ({
      ...action,
      completed: completedActions.has(action.id),
    }))
  }, [completedActions]);

  const handleToggleAction = (event: React.ChangeEvent<HTMLInputElement>, id: number) => {
    if (!user) {
      event.preventDefault(); // Prevents the checkbox from visually ticking
      setShowSignInMessage(true);
      // Hide the message after a few seconds
      setTimeout(() => {
        setShowSignInMessage(false);
      }, 4000);
      return;
    }
    toggleActionCompletion(id);
  }

  const completedActionCount = useMemo(() => completedActions.size, [completedActions]);
  const actionProgressPercentage = useMemo(() => (completedActionCount / actions.length) * 100, [completedActionCount, actions.length]);
  const unlockedActionBadges = useMemo(() => BADGES.filter(badge => completedActionCount >= badge.threshold), [completedActionCount]);

  const completedCoursesCount = useMemo(() => completedCourses.size, [completedCourses]);
  const courseProgressPercentage = useMemo(() => (completedCoursesCount / COURSES.length) * 100, [completedCoursesCount]);
  const unlockedLearningBadges = useMemo(() => LEARNING_BADGES.filter(badge => completedCoursesCount >= badge.threshold), [completedCoursesCount]);

  const completedQuizzesCount = useMemo(() => completedQuizzes.size, [completedQuizzes]);
  const quizProgressPercentage = useMemo(() => (completedQuizzesCount / COURSES.length) * 100, [completedQuizzesCount]);
  const unlockedQuizBadges = useMemo(() => QUIZ_BADGES.filter(badge => completedQuizzesCount >= badge.threshold), [completedQuizzesCount]);


  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 transition-colors duration-300">
      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold text-green-800 dark:text-green-300 mb-4">Daily Green Actions</h2>
         {showSignInMessage && (
          <div className="bg-blue-100 dark:bg-blue-900/50 border-l-4 border-blue-500 text-blue-800 dark:text-blue-200 p-4 mb-4 rounded-r-lg animate-fade-in" role="alert">
              <p className="font-bold">Sign in to save your progress!</p>
              <p>To track your green actions and earn badges, please <Link to="/signin" className="font-semibold underline hover:text-blue-600 dark:hover:text-blue-400">sign in</Link> or <Link to="/signup" className="font-semibold underline hover:text-blue-600 dark:hover:text-blue-400">create an account</Link>.</p>
          </div>
        )}
        <div className="space-y-3">
          {actions.map((action) => (
            <label
              key={action.id}
              htmlFor={`action-${action.id}`}
              className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                action.completed ? 'bg-green-100 dark:bg-green-900/50' : 'bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <input
                  id={`action-${action.id}`}
                  type="checkbox"
                  onChange={(e) => handleToggleAction(e, action.id)}
                  checked={action.completed}
                  className="h-5 w-5 rounded border-gray-300 dark:border-gray-500 text-green-600 focus:ring-green-500 cursor-pointer mr-4 bg-gray-100 dark:bg-gray-600"
              />
              <span className={`flex-grow ${action.completed ? 'line-through text-gray-500 dark:text-gray-400' : 'text-gray-700 dark:text-gray-300'}`}>
                {action.text}
              </span>
            </label>
          ))}
        </div>
      </div>
      <div className="md:col-span-1 space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-green-800 dark:text-green-300 mb-2">Daily Progress</h3>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div
              className="bg-green-500 h-4 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${actionProgressPercentage}%` }}
            ></div>
          </div>
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">{completedActionCount} of {actions.length} actions completed</p>
          
          <h4 className="text-md font-semibold text-green-800 dark:text-green-300 mb-2 mt-4">Badges Earned</h4>
            {unlockedActionBadges.length > 0 ? (
                <div className="flex justify-center space-x-4">
                    {unlockedActionBadges.map(badge => (
                        <div key={badge.id} className="text-center" title={badge.name}>
                            <div className="w-14 h-14 bg-green-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-green-600 dark:text-green-400">
                                {badge.icon}
                            </div>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mt-1">{badge.name}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-3 px-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Complete actions to earn badges!</p>
                </div>
            )}
        </div>
        <div className="border-t dark:border-gray-700 pt-4">
          <h3 className="text-lg font-semibold text-green-800 dark:text-green-300 mb-2">Learning Achievements</h3>
           <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div
              className="bg-blue-500 h-4 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${courseProgressPercentage}%` }}
            ></div>
          </div>
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">{completedCoursesCount} of {COURSES.length} courses completed</p>
          
          <h4 className="text-md font-semibold text-green-800 dark:text-green-300 mb-2 mt-4">Badges Earned</h4>
            {unlockedLearningBadges.length > 0 ? (
                <div className="flex justify-center space-x-4">
                    {unlockedLearningBadges.map(badge => (
                        <div key={badge.id} className="text-center" title={badge.name}>
                            <div className="w-14 h-14 bg-blue-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400">
                                {badge.icon}
                            </div>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mt-1">{badge.name}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-3 px-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Complete courses to earn badges!</p>
                </div>
            )}
        </div>
        <div className="border-t dark:border-gray-700 pt-4">
          <h3 className="text-lg font-semibold text-green-800 dark:text-green-300 mb-2">Quiz Achievements</h3>
           <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4">
            <div
              className="bg-yellow-500 h-4 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${quizProgressPercentage}%` }}
            ></div>
          </div>
          <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-2">{completedQuizzesCount} of {COURSES.length} quizzes passed</p>
          
          <h4 className="text-md font-semibold text-green-800 dark:text-green-300 mb-2 mt-4">Badges Earned</h4>
            {unlockedQuizBadges.length > 0 ? (
                <div className="flex justify-center space-x-4">
                    {unlockedQuizBadges.map(badge => (
                        <div key={badge.id} className="text-center" title={badge.name}>
                            <div className="w-14 h-14 bg-yellow-100 dark:bg-gray-700 rounded-full flex items-center justify-center text-yellow-600 dark:text-yellow-400">
                                {badge.icon}
                            </div>
                            <p className="text-xs font-medium text-gray-600 dark:text-gray-400 mt-1">{badge.name}</p>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-3 px-2 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Pass quizzes to earn badges!</p>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default ActionTracker;
