import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Eye, EyeOff } from 'lucide-react';
import api from '../utils/api';
import { AuthContext } from '../contexts/AuthContext';

const Signup = () => {
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    setError('');

    try {
      console.log('📝 Attempting signup...');
      const response = await api.post('/auth/signup', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        confirmPassword: formData.confirmPassword
      });

      console.log('✅ Signup successful');
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      login({
        id: response.data.user.id,
        name: response.data.user.name,
        role: response.data.user.role,
        token: response.data.token,
        email: response.data.user.email
      });
      navigate('/assessment');
    } catch (err) {
      console.error('❌ Signup error:', err);
      
      // Extract error message from response
      let serverMessage = 'Signup failed';
      if (err.response?.status === 503) {
        // Server is initializing (MongoDB not ready)
        serverMessage = 'Server is starting up. Please wait a moment and try again.';
      } else if (err.response?.data) {
        const data = err.response.data;
        if (data.message) {
          serverMessage = data.message;
        } else if (data.error) {
          serverMessage = data.error;
        } else if (Array.isArray(data.errors) && data.errors.length > 0) {
          serverMessage = data.errors.map(e => e.msg || e.message).join(', ');
        }
      } else if (!err.response) {
        // Network error - backend unreachable
        serverMessage = 'Cannot connect to server. Make sure backend is running on port 5000.';
      }
      
      setError(serverMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fx-page fade-in flex items-center justify-center min-h-screen">
      <div className="fx-section max-w-md mx-auto">
        <div className="text-center mb-8">
          <UserPlus className="h-12 w-12 mx-auto mb-4" style={{color:'#C7A97A'}} />
          <h2 className="fx-hero-title mb-2">Join FitXcel</h2>
          <p className="fx-hero-text">Start your fitness journey today</p>
        </div>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="fx-pill w-full"
            placeholder="Full Name"
            required
          />
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="fx-pill w-full"
            placeholder="Email"
            required
          />
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="fx-pill w-full pr-10"
              placeholder="Password"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="fx-pill w-full"
            placeholder="Confirm Password"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="fx-btn-primary w-full"
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        <div className="text-center mt-6">
          <p className="fx-hero-text">
            Already have an account?{' '}
            <Link to="/login" className="fx-btn-secondary">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;