import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import ProductList from '../../components/ProductList';

const AdminProductsPage: React.FC = () => {
  const products = useSelector((state: RootState) => state.products.list);
  const loading = useSelector((state: RootState) => state.products.loading);
  const error = useSelector((state: RootState) => state.products.error);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Product Management</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      <ProductList products={products} />
    </div>
  );
};

export default AdminProductsPage;
