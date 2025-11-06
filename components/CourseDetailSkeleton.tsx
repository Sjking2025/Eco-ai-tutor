import React from 'react';

const CourseDetailSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 max-w-5xl mx-auto animate-pulse">
      {/* Back link skeleton */}
      <div className="h-4 bg-gray-200 rounded w-1/4 mb-6"></div>

      {/* Title skeleton */}
      <div className="h-10 bg-gray-300 rounded w-3/4 mb-2"></div>
      {/* Badge skeleton */}
      <div className="h-6 bg-gray-200 rounded-full w-24"></div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          {/* Summary title skeleton */}
          <div className="h-8 bg-gray-300 rounded w-1/2 mb-3"></div>
          {/* Summary paragraph skeleton */}
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-5/6"></div>
          </div>

          {/* Key points title skeleton */}
          <div className="h-6 bg-gray-300 rounded w-1/3 mt-8 mb-4"></div>
          {/* Key points list skeleton */}
          <div className="space-y-3">
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
            <div className="h-4 bg-gray-200 rounded w-4/5"></div>
            <div className="h-4 bg-gray-200 rounded w-full"></div>
          </div>
        </div>
        <div className="lg:col-span-2">
          {/* Video skeleton */}
          <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg"></div>
          {/* Video caption skeleton */}
          <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto mt-2"></div>
        </div>
      </div>
      
      {/* Button skeleton */}
      <div className="mt-10 pt-6 border-t text-center">
        <div className="h-12 bg-gray-300 rounded-full w-48 mx-auto"></div>
      </div>
    </div>
  );
};

export default CourseDetailSkeleton;
