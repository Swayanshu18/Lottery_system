import React, { useState } from 'react';
import { registerUser } from '../../api/authApi';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [form, setForm] = useState({ 
    name: '', 
    rollNo: '', 
    email: '', 
    password: '', 
    role: 'student' // default matches schema
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = e => 
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setError(''); 
    setSuccess('');
    try {
      await registerUser(form);
      setSuccess('Registered. Redirecting to login...');
      setTimeout(() => navigate('/login'), 1400);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Register</h2>
      {error && <p style={{color:'red'}}>{error}</p>}
      {success && <p style={{color:'green'}}>{success}</p>}
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom:8 }}>
          <input 
            name="name" 
            placeholder="Full name" 
            value={form.name} 
            onChange={handleChange} 
            required 
            style={{ width:'100%', padding:8 }} 
          />
        </div>
        <div style={{ marginBottom:8 }}>
          <input 
            name="rollNo" 
            placeholder="Roll number" 
            value={form.rollNo} 
            onChange={handleChange} 
            required 
            style={{ width:'100%', padding:8 }} 
          />
        </div>
        <div style={{ marginBottom:8 }}>
          <input 
            name="email" 
            placeholder="Email" 
            value={form.email} 
            onChange={handleChange} 
            required 
            style={{ width:'100%', padding:8 }} 
          />
        </div>
        <div style={{ marginBottom:8 }}>
          <input 
            name="password" 
            type="password" 
            placeholder="Password" 
            value={form.password} 
            onChange={handleChange} 
            required 
            minLength={6} 
            style={{ width:'100%', padding:8 }} 
          />
        </div>
        <div style={{ marginBottom:8 }}>
          <select 
            name="role" 
            value={form.role} 
            onChange={handleChange} 
            style={{ width:'100%', padding:8 }}
          >
            <option value="student">Student</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button type="submit" style={{ width:'100%', padding:10 }}>Register</button>
      </form>
      <div style={{ marginTop:10 }}>
        <Link to="/login">Already have an account? Login</Link>
      </div>
    </div>
  );
};

export default Register;
