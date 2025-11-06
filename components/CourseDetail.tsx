import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { COURSES } from '../constants';
import { useCourseCompletion } from '../hooks/useCourseCompletion';
import { useVideoProgress } from '../hooks/useVideoProgress';
import { useQuizCompletion } from '../hooks/useQuizCompletion';
import type { Course } from '../types';
import CourseDetailSkeleton from './CourseDetailSkeleton';
import Quiz from './Quiz';

const CourseDetail: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const [course, setCourse] = useState<Course | null | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(true);
  
  const { completedCourses, markAsComplete } = useCourseCompletion();
  const { completedQuizzes } = useQuizCompletion();
  const { progress, setProgress } = useVideoProgress(Number(courseId));


  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      const foundCourse = COURSES.find(c => c.id === Number(courseId));
      setCourse(foundCourse || null);
      setIsLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [courseId]);

  if (isLoading) {
    return <CourseDetailSkeleton />;
  }

  if (!course) {
    return (
      <div className="text-center p-10 bg-white dark:bg-gray-800 rounded-2xl shadow-lg transition-colors duration-300">
        <h2 className="text-2xl font-bold text-red-600">Course not found!</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-2">The course you are looking for does not exist.</p>
        <Link 
          to="/courses"
          className="mt-6 inline-block bg-green-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-green-700 transition-colors"
        >
          Back to Courses
        </Link>
      </div>
    );
  }
  
  const isCourseCompleted = completedCourses.has(course.id);
  const isQuizCompleted = completedQuizzes.has(course.id);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 max-w-5xl mx-auto animate-fade-in transition-colors duration-300">
      <div className="mb-6">
        <Link to="/courses" className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300 font-semibold text-sm">
          &larr; Back to all courses
        </Link>
      </div>

      <h1 className="text-4xl font-bold text-green-800 dark:text-green-300 mb-2">{course.title}</h1>
      <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">{course.duration} Read</span>
      
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-3">Course Summary</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{course.summary}</p>

          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mt-8 mb-4">Key Learning Points</h3>
          <ul className="space-y-3">
            {course.keyPoints.map((point, index) => (
              <li key={index} className="flex items-start">
                <span className="text-green-500 mr-3 mt-1">&#10004;</span>
                <p className="text-gray-600 dark:text-gray-400">{point}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-2">
           <div className="aspect-w-16 aspect-h-9">
             <iframe 
                src={course.videoUrl}
                title={`Video for ${course.title}`}
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
                className="w-full h-full rounded-lg shadow-lg"
              ></iframe>
           </div>
            <div className="mt-4">
              <label htmlFor="videoProgress" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">My Watch Progress: <span className="font-bold text-green-600 dark:text-green-400">{progress}%</span></label>
              <input 
                id="videoProgress"
                type="range" 
                min="0" 
                max="100" 
                value={progress}
                onChange={(e) => setProgress(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 dark:bg-gray-600 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
            </div>
           <p className="text-xs text-gray-400 mt-2 text-center">Drag the slider to track your video progress.</p>
        </div>
      </div>
       <div className="mt-10 pt-6 border-t dark:border-gray-700">
          <div className="text-center mb-8 bg-green-50 dark:bg-gray-700/50 p-4 rounded-xl">
            <h2 className="text-2xl font-bold text-green-800 dark:text-green-300">Ready to Check Your Understanding?</h2>
            <p className="text-gray-600 dark:text-gray-400 mt-2 max-w-2xl mx-auto">
              Feel free to review the course material above. When you're ready, take the quiz to test your knowledge and lock in what you've learned!
            </p>
          </div>
          <Quiz courseId={course.id} questions={course.quiz} description={course.quizDescription} />
       </div>
       <div className="mt-10 pt-6 border-t dark:border-gray-700 text-center">
            <button
              onClick={() => markAsComplete(course.id)}
              disabled={isCourseCompleted}
              className={`inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full transition-colors duration-200 ${
                isCourseCompleted
                  ? 'bg-green-600 text-white cursor-not-allowed'
                  : 'text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400'
              }`}
            >
              {isCourseCompleted ? (
                <>
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                  Module Completed!
                </>
              ) : (
                'Mark Module as Complete'
              )}
            </button>
       </div>
    </div>
  );
};

export default CourseDetail;
