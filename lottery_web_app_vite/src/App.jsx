import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import AdminHome from './pages/AdminHome';
import StudentHome from './pages/StudentHome';
import { AuthContext } from './context/AuthContext';

const ProtectedRoute = ({ children, role }) => {
  const { authData } = useContext(AuthContext);
  if (!authData) return <Navigate to="/login" replace />;
  if (role && authData.role !== role) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminHome/></ProtectedRoute>} />
        <Route path="/student" element={<ProtectedRoute role="student"><StudentHome/></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
