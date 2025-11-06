import React from 'react';
import { useAuth } from '../hooks/useAuth';
import Dashboard from './Dashboard';
import GuestHome from './GuestHome';

const Home: React.FC = () => {
  const { user } = useAuth();
  return user ? <Dashboard /> : <GuestHome />;
};

export default Home;