import React from 'react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import UserList from '../../components/UserList';

const AdminUsersPage: React.FC = () => {
  const users = useSelector((state: RootState) => state.users.list);
  const loading = useSelector((state: RootState) => state.users.loading);
  const error = useSelector((state: RootState) => state.users.error);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold">User Management</h1>
      {loading && <p>Loading...</p>}
      {error && <p className="text-red-500">Error: {error}</p>}
      <UserList users={users} />
    </div>
  );
};

export default AdminUsersPage;
