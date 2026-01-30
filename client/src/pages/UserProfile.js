import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import api from '../utils/api';
import '../styles/UserProfile.css';

const UserProfile = () => {
  const { user, logout } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    fitnessGoal: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get('/user/me');
      setProfile(response.data);
      setFormData({
        name: response.data.name || '',
        age: response.data.age || '',
        gender: response.data.gender || '',
        height: response.data.height || '',
        weight: response.data.weight || '',
        fitnessGoal: response.data.fitnessGoal || ''
      });
      setError('');
    } catch (err) {
      setError('Failed to load profile');
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSaveProfile = async () => {
    try {
      setLoading(true);
      const response = await api.put('/user/me', formData);
      setProfile(response.data.user);
      setEditing(false);
      setSuccess('Profile updated successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to update profile');
      console.error('Error updating profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setEditing(false);
    fetchProfile();
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="loading">Loading profile...</div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            {profile?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info-header">
            <h1>{profile?.name}</h1>
            <p className="profile-email">{profile?.email}</p>
            <div className="profile-badges">
              <span className={`badge role-badge ${profile?.role}`}>
                {profile?.role === 'admin' ? '👑 Admin' : '👤 User'}
              </span>
              {profile?.subscriptionPlan && profile.subscriptionPlan !== 'Free' && (
                <span className="badge subscription-badge">
                  ⭐ {profile.subscriptionPlan}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Alert Messages */}
        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {/* Profile Content */}
        <div className="profile-content">
          {!editing ? (
            <>
              {/* Display Mode */}
              <div className="profile-section">
                <h2>Personal Information</h2>
                <div className="info-grid">
                  <div className="info-item">
                    <label>Full Name</label>
                    <p>{profile?.name}</p>
                  </div>
                  <div className="info-item">
                    <label>Email</label>
                    <p>{profile?.email}</p>
                  </div>
                  <div className="info-item">
                    <label>Age</label>
                    <p>{profile?.age ? `${profile.age} years` : 'Not provided'}</p>
                  </div>
                  <div className="info-item">
                    <label>Gender</label>
                    <p>{profile?.gender || 'Not provided'}</p>
                  </div>
                  <div className="info-item">
                    <label>Height</label>
                    <p>{profile?.height ? `${profile.height} cm` : 'Not provided'}</p>
                  </div>
                  <div className="info-item">
                    <label>Weight</label>
                    <p>{profile?.weight ? `${profile.weight} kg` : 'Not provided'}</p>
                  </div>
                  <div className="info-item">
                    <label>Fitness Goal</label>
                    <p>{profile?.fitnessGoal || 'Not provided'}</p>
                  </div>
                  <div className="info-item">
                    <label>Current Streak</label>
                    <p>🔥 {profile?.streak || 0} days</p>
                  </div>
                </div>
              </div>

              {/* Subscription Section */}
              <div className="profile-section">
                <h2>Subscription</h2>
                <div className="subscription-info">
                  <div className="subscription-card">
                    <p className="plan-name">{profile?.subscriptionPlan || 'Free'}</p>
                    {profile?.subscriptionStart && (
                      <p className="plan-dates">
                        Since {new Date(profile.subscriptionStart).toLocaleDateString()}
                      </p>
                    )}
                    {profile?.subscriptionEnd && (
                      <p className="plan-dates">
                        Until {new Date(profile.subscriptionEnd).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="profile-actions">
                <button 
                  className="btn btn-primary" 
                  onClick={() => setEditing(true)}
                >
                  ✏️ Edit Profile
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={logout}
                >
                  🚪 Logout
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Edit Mode */}
              <div className="profile-section edit-section">
                <h2>Edit Profile</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="age">Age</label>
                    <input
                      id="age"
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="form-input"
                      min="1"
                      max="120"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="gender">Gender</label>
                    <select
                      id="gender"
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="height">Height (cm)</label>
                    <input
                      id="height"
                      type="number"
                      name="height"
                      value={formData.height}
                      onChange={handleInputChange}
                      className="form-input"
                      min="1"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="weight">Weight (kg)</label>
                    <input
                      id="weight"
                      type="number"
                      name="weight"
                      value={formData.weight}
                      onChange={handleInputChange}
                      className="form-input"
                      min="1"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="fitnessGoal">Fitness Goal</label>
                    <select
                      id="fitnessGoal"
                      name="fitnessGoal"
                      value={formData.fitnessGoal}
                      onChange={handleInputChange}
                      className="form-input"
                    >
                      <option value="">Select Goal</option>
                      <option value="Lose">Lose Weight</option>
                      <option value="Gain">Gain Muscle</option>
                      <option value="Maintain">Maintain</option>
                    </select>
                  </div>
                </div>

                {/* Edit Actions */}
                <div className="profile-actions">
                  <button 
                    className="btn btn-success" 
                    onClick={handleSaveProfile}
                    disabled={loading}
                  >
                    {loading ? 'Saving...' : '✅ Save Changes'}
                  </button>
                  <button 
                    className="btn btn-secondary" 
                    onClick={handleCancel}
                    disabled={loading}
                  >
                    ❌ Cancel
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
