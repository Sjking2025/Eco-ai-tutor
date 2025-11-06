import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './components/Home';
import ActionTracker from './components/ActionTracker';
import CarbonCalculator from './components/CarbonCalculator';
import SustainabilityCourses from './components/SustainabilityCourses';
import CourseDetail from './components/CourseDetail';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import Footer from './components/Footer';
import { AuthProvider } from './hooks/useAuth';
import { GamificationProvider } from './hooks/useGamification';
import { ThemeProvider } from './hooks/useTheme';
import EcoTutor from './components/EcoTutor';

const App: React.FC = () => {
  return (
    <HashRouter>
      <AuthProvider>
        <ThemeProvider>
          <GamificationProvider>
            <div className="bg-green-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200 flex flex-col transition-colors duration-300">
              <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow">
                <Header />
                <main className="mt-8">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/chat" element={<EcoTutor />} />
                    <Route path="/tracker" element={<ActionTracker />} />
                    <Route path="/calculator" element={<CarbonCalculator />} />
                    <Route path="/courses" element={<SustainabilityCourses />} />
                    <Route path="/courses/:courseId" element={<CourseDetail />} />
                    <Route path="/signin" element={<SignIn />} />
                    <Route path="/signup" element={<SignUp />} />
                  </Routes>
                </main>
              </div>
              <Footer />
            </div>
          </GamificationProvider>
        </ThemeProvider>
      </AuthProvider>
    </HashRouter>
  );
};

export default App;