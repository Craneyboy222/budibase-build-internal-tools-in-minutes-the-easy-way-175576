import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import DashboardOverview from '../components/DashboardOverview';

const DashboardPage: React.FC = () => {
  const user = useSelector((state: RootState) => state.auth.user);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <DashboardOverview user={user} />
    </div>
  );
};

export default DashboardPage;
