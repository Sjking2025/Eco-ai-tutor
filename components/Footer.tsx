import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm mt-12 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="md:col-span-1">
            <h3 className="text-lg font-bold text-green-800 dark:text-green-300">Eco-AI Tutor</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
              Your personal guide to a sustainable future. Learn, act, and make a difference.
            </p>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-semibold text-gray-700 dark:text-gray-300">Quick Links</h4>
            <ul className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="#/about" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">About Us</a></li>
              <li><a href="#/faq" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">FAQ</a></li>
              <li><a href="#/courses" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">All Courses</a></li>
            </ul>
          </div>
          <div className="md:col-span-1">
            <h4 className="font-semibold text-gray-700 dark:text-gray-300">Explore Further</h4>
            <ul className="mt-2 space-y-1 text-sm text-gray-600 dark:text-gray-400">
              <li><a href="https://www.worldwildlife.org/" target="_blank" rel="noopener noreferrer" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">WWF</a></li>
              <li><a href="https://www.greenpeace.org/" target="_blank" rel="noopener noreferrer" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">Greenpeace</a></li>
              <li><a href="https://www.un.org/sustainabledevelopment/" target="_blank" rel="noopener noreferrer" className="hover:text-green-600 dark:hover:text-green-400 transition-colors">UN Sustainable Development Goals</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 dark:border-gray-700 pt-6 text-center text-sm text-gray-500 dark:text-gray-400">
          <p>&copy; {new Date().getFullYear()} Eco-AI Tutor. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
