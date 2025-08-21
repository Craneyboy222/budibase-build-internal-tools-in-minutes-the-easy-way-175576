import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { useParams } from 'react-router-dom';

const CategoryDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const category = useSelector((state: RootState) => state.categories.list.find(c => c.id === id));

  if (!category) return <p>Category not found</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">{category.name}</h1>
      <p>{category.description}</p>
    </div>
  );
};

export default CategoryDetailPage;
