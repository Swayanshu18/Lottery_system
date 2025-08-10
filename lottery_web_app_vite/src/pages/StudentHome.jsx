import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const StudentHome = () => {
  const { authData, logout } = useContext(AuthContext);
  return (
    <div style={{ padding:20 }}>
      <h1>Student Dashboard</h1>
      <p>Welcome, {authData?.name}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default StudentHome;
