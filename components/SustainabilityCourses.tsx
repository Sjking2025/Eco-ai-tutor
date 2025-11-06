import React from 'react';
import { Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { useCourseCompletion } from '../hooks/useCourseCompletion';
import { useQuizCompletion } from '../hooks/useQuizCompletion';
import { useAllVideoProgress } from '../hooks/useVideoProgress';

// Simple, self-contained icon components for the badges
const CheckCircleIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
  </svg>
);

const QuizPassedIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 15l-4-4 1.5-6 5 2 5-2 1.5 6z" />
        <circle cx="12" cy="10" r="7" />
    </svg>
);

const SustainabilityCourses: React.FC = () => {
  const { completedCourses } = useCourseCompletion();
  const { completedQuizzes } = useQuizCompletion();
  const { allVideoProgress } = useAllVideoProgress();
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 max-w-7xl mx-auto transition-colors duration-300">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-green-800 dark:text-green-300">Sustainability Courses</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-2xl mx-auto">
          Explore these short, AI-curated modules to learn about key environmental topics and discover how you can make a positive impact.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {COURSES.map((course) => {
          const isCourseDone = completedCourses.has(course.id);
          const isQuizDone = completedQuizzes.has(course.id);
          const progress = allVideoProgress[course.id] || 0;
          
          return (
            <Link to={`/courses/${course.id}`} key={course.id} className="group block">
              <div className="relative bg-gray-50 dark:bg-gray-800/50 dark:hover:bg-gray-700/60 rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transform group-hover:-translate-y-2 transition-all duration-300 ease-in-out flex flex-col h-full">
                {isCourseDone ? (
                  <div className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center shadow-md" title="Module Completed">
                    <CheckCircleIcon />
                    Completed
                  </div>
                ) : isQuizDone ? (
                  <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs font-bold pl-2 pr-2.5 py-1 rounded-full flex items-center shadow-md" title="Quiz Passed">
                    <QuizPassedIcon />
                    Quiz Passed
                  </div>
                ) : null}
                
                <img src={course.imageUrl} alt={course.title} className="w-full h-48 object-cover" />
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold text-green-800 dark:text-green-300 mb-2">{course.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm flex-grow mb-4">{course.description}</p>
                  
                  {progress > 0 && !isCourseDone && (
                    <div className="mb-4">
                      <div className="flex justify-between items-center mb-1 text-xs">
                        <span className="font-semibold text-gray-500 dark:text-gray-400">Video Progress</span>
                        <span className="font-bold text-green-600 dark:text-green-400">{progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                        <div className="bg-green-500 h-1.5 rounded-full" style={{ width: `${progress}%` }}></div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center mt-auto">
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded-full">{course.duration} Read</span>
                    <span className="inline-block text-sm font-semibold text-green-600 dark:text-green-400 group-hover:text-green-700 dark:group-hover:text-green-300 group-hover:scale-105 group-hover:translate-x-1 transition-transform duration-300 ease-in-out">
                      Start Learning &rarr;
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default SustainabilityCourses;
