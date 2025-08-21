import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import CategoryList from '../components/CategoryList';

const CategoriesPage: React.FC = () => {
  const categories = useSelector((state: RootState) => state.categories.list);
  const loading = useSelector((state: RootState) => state.categories.loading);
  const error = useSelector((state: RootState) => state.categories.error);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Categories</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      <CategoryList categories={categories} />
    </div>
  );
};

export default CategoriesPage;
