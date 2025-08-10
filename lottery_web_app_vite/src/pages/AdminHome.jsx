import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const AdminHome = () => {
  const { authData, logout } = useContext(AuthContext);
  return (
    <div style={{ padding:20 }}>
      <h1>Admin Dashboard</h1>
      <p>Welcome, {authData?.name}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default AdminHome;
