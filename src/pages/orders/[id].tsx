import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { useParams } from 'react-router-dom';

const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const order = useSelector((state: RootState) => state.orders.list.find(o => o.id === id));

  if (!order) return <p>Order not found</p>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">Order #{order.id}</h1>
      <p>Status: {order.status}</p>
    </div>
  );
};

export default OrderDetailPage;
