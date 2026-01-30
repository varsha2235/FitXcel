import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Eye, EyeOff } from 'lucide-react';
import api from '../utils/api';
import { AuthContext } from '../contexts/AuthContext';

const Login = () => {
  const { login } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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
    setLoading(true);
    setError('');

    try {
      console.log('🔓 Attempting login...');
      const response = await api.post('/auth/login', {
        email: formData.email,
        password: formData.password
      });

      console.log('✅ Login successful');
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      
      login({ 
        id: response.data.user.id, 
        name: response.data.user.name, 
        role: response.data.user.role, 
        token: response.data.token,
        email: response.data.user.email
      });

      // Role-based redirect
      if (response.data.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else if (response.data.user.assessmentTaken) {
        navigate('/dashboard');
      } else {
        navigate('/assessment');
      }
    } catch (err) {
      console.error('❌ Login error:', err);
      
      // Extract error message from response
      let errorMsg = 'Login failed';
      if (err.response?.status === 503) {
        // Server is initializing (MongoDB not ready)
        errorMsg = 'Server is starting up. Please wait a moment and try again.';
      } else if (err.response?.data) {
        const data = err.response.data;
        if (data.message) {
          errorMsg = data.message;
        } else if (data.error) {
          errorMsg = data.error;
        } else if (Array.isArray(data.errors) && data.errors.length > 0) {
          errorMsg = data.errors[0].msg || data.errors[0].message || 'Validation failed';
        }
      } else if (!err.response) {
        // Network error - backend unreachable
        errorMsg = 'Cannot connect to server. Make sure backend is running on port 5000.';
      }
      
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fx-page fade-in flex items-center justify-center min-h-screen">
      <div className="fx-section max-w-md mx-auto">
        <div className="text-center mb-8">
          <LogIn className="h-12 w-12 mx-auto mb-4" style={{color:'#C7A97A'}} />
          <h2 className="fx-hero-title mb-2">Welcome Back</h2>
          <p className="fx-hero-text">Continue your fitness journey</p>
        </div>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit} className="space-y-4">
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
          <button
            type="submit"
            disabled={loading}
            className="fx-btn-primary w-full"
          >
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>
        <div className="text-center mt-6">
          <p className="fx-hero-text">
            Don't have an account?{' '}
            <Link to="/signup" className="fx-btn-secondary">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
