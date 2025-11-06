import React from 'react';
import { Link } from 'react-router-dom';
import { ChatIcon, ChecklistIcon, CalculatorIcon, CoursesIcon } from './icons/NavIcons';

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    link: string;
    linkText: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, link, linkText }) => (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl text-center shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300">
        <div className="flex justify-center items-center mb-4 text-green-600 dark:text-green-400 h-12 w-12 mx-auto bg-green-100 dark:bg-gray-700 rounded-full">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">{title}</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">{description}</p>
        <Link to={link} className="font-semibold text-green-600 dark:text-green-400 hover:underline">
            {linkText} &rarr;
        </Link>
    </div>
);

const GuestHome: React.FC = () => {
    return (
        <div className="animate-fade-in space-y-12">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 md:p-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-green-800 dark:text-green-300">Your Personal Guide to a Sustainable Future</h1>
                <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                    Eco-AI Tutor makes learning about sustainability simple and engaging. Chat with our AI, track your green actions, and take courses to become a planet protector.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                    <Link to="/chat" className="w-full sm:w-auto bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors text-lg shadow-md hover:shadow-lg transform hover:-translate-y-1">
                        Start Chatting with Eco-AI
                    </Link>
                    <Link to="/signup" className="w-full sm:w-auto bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-8 py-3 rounded-full font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-lg">
                        Sign Up & Track Progress
                    </Link>
                </div>
            </div>

            <div>
                <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-gray-200 mb-8">Explore Our Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <FeatureCard
                        icon={<ChatIcon />}
                        title="AI Tutor Chat"
                        description="Ask anything about sustainability and get instant, clear answers from our friendly AI."
                        link="/chat"
                        linkText="Try the Chat"
                    />
                    <FeatureCard
                        icon={<ChecklistIcon />}
                        title="Action Tracker"
                        description="Log your daily green habits, earn points, and watch your positive impact grow."
                        link="/tracker"
                        linkText="Start Tracking"
                    />
                    <FeatureCard
                        icon={<CalculatorIcon />}
                        title="Carbon Calculator"
                        description="Estimate your carbon footprint and get personalized tips to reduce it."
                        link="/calculator"
                        linkText="Calculate Now"
                    />
                    <FeatureCard
                        icon={<CoursesIcon />}
                        title="Interactive Courses"
                        description="Take short, engaging courses on topics like renewable energy and recycling."
                        link="/courses"
                        linkText="Explore Courses"
                    />
                </div>
            </div>
        </div>
    );
};

export default GuestHome;