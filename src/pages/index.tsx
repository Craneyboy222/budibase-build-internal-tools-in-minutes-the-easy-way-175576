import React from 'react';
import { useSelector } from 'react-redux';
import ProjectList from '../components/ProjectList';
import { RootState } from '../store';

const HomePage: React.FC = () => {
  const projects = useSelector((state: RootState) => state.projects.list);
  const loading = useSelector((state: RootState) => state.projects.loading);
  const error = useSelector((state: RootState) => state.projects.error);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Projects</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      <ProjectList projects={projects} />
    </div>
  );
};

export default HomePage;
