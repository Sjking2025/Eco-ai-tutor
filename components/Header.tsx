import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { LeafIcon, HomeIcon, ChatIcon, CalculatorIcon, ChecklistIcon, CoursesIcon } from './icons/NavIcons';
import { SunIcon, MoonIcon } from './icons/ThemeIcons';
import { useAuth } from '../hooks/useAuth';
import { useGamification } from '../hooks/useGamification';
import { useTheme } from '../hooks/useTheme';

const Header: React.FC = () => {
  const { user, signOut } = useAuth();
  const { level, points } = useGamification();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { path: '/', label: 'Home', icon: <HomeIcon /> },
    { path: '/chat', label: 'Eco AI Chat', icon: <ChatIcon /> },
    { path: '/tracker', label: 'Action Tracker', icon: <ChecklistIcon /> },
    { path: '/calculator', label: 'Carbon Calculator', icon: <CalculatorIcon /> },
    { path: '/courses',label: 'Courses', icon: <CoursesIcon /> },
  ];

  return (
    <header className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 flex flex-col lg:flex-row justify-between items-center gap-4 transition-colors duration-300">
      <Link to="/" className="flex items-center flex-shrink-0">
        <div className="text-green-600">
          <LeafIcon />
        </div>
        <h1 className="text-2xl font-bold text-green-800 dark:text-green-300 ml-3">Eco-AI Tutor</h1>
      </Link>
      
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <nav className="flex-shrink-0 flex space-x-1 sm:space-x-2 bg-green-100 dark:bg-gray-700 p-1.5 rounded-full">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              title={item.label}
              end={item.path === '/'} 
              className={({ isActive }) => `flex items-center px-3 sm:px-4 py-2 rounded-full text-sm font-semibold transition-colors duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 ${
                isActive
                  ? 'bg-green-600 text-white shadow-md'
                  : 'text-green-700 dark:text-green-300 hover:bg-green-200 dark:hover:bg-gray-600'
              }`}
            >
              <span className="sm:mr-2">{item.icon}</span>
              <span className="hidden md:inline">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="flex-shrink-0 flex items-center space-x-2">
          {user ? (
            <>
              <div className="text-right hidden sm:block">
                <div className="font-bold text-sm text-green-700 dark:text-green-300">{level.name}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{points} Points</div>
              </div>
              <button
                onClick={signOut}
                className="px-4 py-2 rounded-full text-sm font-semibold bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                to="/signin"
                className="px-4 py-2 rounded-full text-sm font-semibold text-green-700 dark:text-green-300 hover:bg-green-100 dark:hover:bg-gray-700 transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded-full text-sm font-semibold bg-green-600 text-white hover:bg-green-700 transition-colors"
              >
                Sign Up
              </Link>
            </>
          )}
           <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;