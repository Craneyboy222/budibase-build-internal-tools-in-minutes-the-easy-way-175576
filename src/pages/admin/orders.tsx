import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import OrderList from '../../components/OrderList';

const AdminOrdersPage: React.FC = () => {
  const orders = useSelector((state: RootState) => state.orders.list);
  const loading = useSelector((state: RootState) => state.orders.loading);
  const error = useSelector((state: RootState) => state.orders.error);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Order Management</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      <OrderList orders={orders} />
    </div>
  );
};

export default AdminOrdersPage;
