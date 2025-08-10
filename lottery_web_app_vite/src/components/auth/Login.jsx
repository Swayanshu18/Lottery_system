import React, { useState, useContext } from 'react';
import { loginUser } from '../../api/authApi';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { setAuthData } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    try {
      const res = await loginUser({ email, password });
      const { token, role, name } = res.data;
      setAuthData({ token, role, name });
      localStorage.setItem('token', token);
      localStorage.setItem('role', role);
      localStorage.setItem('name', name);
      if (role === 'admin') navigate('/admin');
      else navigate('/student');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 8 }}>
          <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required style={{ width:'100%', padding:8 }} />
        </div>
        <div style={{ marginBottom: 8 }}>
          <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required style={{ width:'100%', padding:8 }} />
        </div>
        <button type="submit" style={{ width:'100%', padding:10 }}>Login</button>
      </form>
      <div style={{ marginTop: 10 }}>
        <Link to="/register">Create account</Link>
      </div>
    </div>
  );
};

export default Login;
