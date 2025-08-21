import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import AnalyticsDashboard from '../../components/AnalyticsDashboard';

const AdminAnalyticsPage: React.FC = () => {
  const analyticsData = useSelector((state: RootState) => state.analytics.data);
  const loading = useSelector((state: RootState) => state.analytics.loading);
  const error = useSelector((state: RootState) => state.analytics.error);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Analytics</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      <AnalyticsDashboard data={analyticsData} />
    </div>
  );
};

export default AdminAnalyticsPage;
