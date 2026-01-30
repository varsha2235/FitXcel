import React, { useState, useEffect, useContext } from 'react';
import { Upload, Edit2, Save, X, Flame, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../contexts/AuthContext';
import '../styles/Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const { user: authUser } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Edit form state
  const [editForm, setEditForm] = useState({
    name: '',
    email: '',
    age: '',
    gender: '',
    height: '',
    weight: '',
    fitnessGoal: ''
  });

  // Fetch profile on mount
  useEffect(() => {
    // Redirect to login if not authenticated
    if (!authUser) {
      navigate('/login');
      return;
    }
    fetchProfile();
  }, [authUser, navigate]);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/user/me');
      setProfile(response.data);
      setEditForm({
        name: response.data.name || '',
        email: response.data.email || '',
        age: response.data.age || '',
        gender: response.data.gender || '',
        height: response.data.height || '',
        weight: response.data.weight || '',
        fitnessGoal: response.data.fitnessGoal || ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load profile');
      console.error('Profile fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle avatar upload
  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      setError('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB');
      return;
    }

    try {
      setUploadingAvatar(true);
      setError(null);

      const formData = new FormData();
      formData.append('avatar', file);

      const response = await api.post('/user/me/avatar', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      setProfile(response.data.user);
      setSuccessMessage('Profile photo updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload avatar');
      console.error('Avatar upload error:', err);
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Handle edit form changes
  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle profile update
  const handleSaveProfile = async () => {
    try {
      setIsSaving(true);
      setError(null);

      const response = await api.put('/user/me', {
        name: editForm.name,
        age: editForm.age ? parseInt(editForm.age) : null,
        gender: editForm.gender || null,
        height: editForm.height ? parseInt(editForm.height) : null,
        weight: editForm.weight ? parseInt(editForm.weight) : null,
        fitnessGoal: editForm.fitnessGoal || null
      });

      setProfile(response.data.user);
      setIsEditing(false);
      setSuccessMessage('Profile updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
      console.error('Profile update error:', err);
    } finally {
      setIsSaving(false);
    }
  };

  // Helper function to get initials
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Helper function to format date
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="fx-page profile-page">
        <div className="profile-header fx-card loading-card">
          <div className="skeleton skeleton-avatar"></div>
          <div className="skeleton skeleton-text" style={{ width: '60%', height: '24px', marginTop: '1rem' }}></div>
          <div className="skeleton skeleton-text" style={{ width: '40%', height: '16px', marginTop: '0.5rem' }}></div>
        </div>
        <div className="skeleton skeleton-text" style={{ width: '100%', height: '300px', borderRadius: '28px', marginTop: '2rem' }}></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="fx-page profile-page">
        <div className="error-card fx-card">
          <h2 style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}>Unable to Load Profile</h2>
          <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>{error || 'Unable to load profile. Please try again.'}</p>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button className="fx-btn-primary" onClick={fetchProfile}>Try Again</button>
            <button 
              className="fx-btn-secondary" 
              onClick={() => navigate('/login')}
              style={{ background: 'var(--color-surface-soft)', color: 'var(--color-primary)' }}
            >
              Go to Login
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fx-page profile-page">
      {/* Success Message */}
      {successMessage && (
        <div className="success-message">
          {successMessage}
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {/* Profile Header Card */}
      <div className="profile-header fx-card">
        <div className="avatar-section">
          {/* Avatar */}
          <div className="avatar-container">
            {profile.avatarUrl ? (
              <img src={profile.avatarUrl} alt={profile.name} className="avatar-image" />
            ) : (
              <div className="avatar-initials">
                {getInitials(profile.name)}
              </div>
            )}
            {/* Avatar Upload Button */}
            <label htmlFor="avatar-input" className="avatar-upload-btn">
              <Upload size={16} />
            </label>
            <input
              id="avatar-input"
              type="file"
              accept="image/*"
              onChange={handleAvatarChange}
              disabled={uploadingAvatar}
              style={{ display: 'none' }}
            />
          </div>

          {/* User Info */}
          <div className="user-info">
            <h1>{profile.name}</h1>
            <p className="user-email">{profile.email}</p>
            {profile.createdAt && (
              <p className="member-since">
                <Calendar size={14} />
                Member since {formatDate(profile.createdAt)}
              </p>
            )}
          </div>
        </div>

        {/* Edit Button */}
        {!isEditing && (
          <button
            className="fx-btn-primary edit-profile-btn"
            onClick={() => setIsEditing(true)}
          >
            <Edit2 size={16} />
            Edit Profile
          </button>
        )}
      </div>

      {/* Edit Profile Form */}
      {isEditing && (
        <div className="edit-form-card fx-card">
          <h2>Edit Profile</h2>
          <form onSubmit={(e) => { e.preventDefault(); handleSaveProfile(); }}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                name="name"
                value={editForm.name}
                onChange={handleEditChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                name="email"
                value={editForm.email}
                disabled
                className="form-input disabled"
                title="Email cannot be changed"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="age">Age</label>
                <input
                  id="age"
                  type="number"
                  name="age"
                  value={editForm.age}
                  onChange={handleEditChange}
                  placeholder="Enter your age"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="gender">Gender</label>
                <select
                  id="gender"
                  name="gender"
                  value={editForm.gender}
                  onChange={handleEditChange}
                  className="form-input"
                >
                  <option value="">Not specified</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="height">Height (cm)</label>
                <input
                  id="height"
                  type="number"
                  name="height"
                  value={editForm.height}
                  onChange={handleEditChange}
                  placeholder="e.g., 175"
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="weight">Weight (kg)</label>
                <input
                  id="weight"
                  type="number"
                  name="weight"
                  value={editForm.weight}
                  onChange={handleEditChange}
                  placeholder="e.g., 70"
                  className="form-input"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="fitnessGoal">Fitness Goal</label>
              <select
                id="fitnessGoal"
                name="fitnessGoal"
                value={editForm.fitnessGoal}
                onChange={handleEditChange}
                className="form-input"
              >
                <option value="">Not specified</option>
                <option value="Lose">Lose Weight</option>
                <option value="Gain">Gain Muscle</option>
                <option value="Maintain">Maintain</option>
              </select>
            </div>

            <div className="form-actions">
              <button
                type="button"
                className="fx-btn-secondary"
                onClick={() => setIsEditing(false)}
              >
                <X size={16} />
                Cancel
              </button>
              <button
                type="submit"
                className="fx-btn-primary"
                disabled={isSaving}
              >
                <Save size={16} />
                {isSaving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Profile Info Grid */}
      <div className="profile-grid">
        {/* Personal Information Card */}
        <div className="fx-card personal-info-card">
          <h2>Personal Information</h2>
          <div className="info-grid">
            <div className="info-item">
              <span className="info-label">Age</span>
              <span className="info-value">{profile.age || '-'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Gender</span>
              <span className="info-value">{profile.gender || '-'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Height</span>
              <span className="info-value">{profile.height ? `${profile.height} cm` : '-'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Weight</span>
              <span className="info-value">{profile.weight ? `${profile.weight} kg` : '-'}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Fitness Goal</span>
              <span className="info-value">
                {profile.fitnessGoal ? (
                  <>
                    {profile.fitnessGoal === 'Lose' && '💪 Lose Weight'}
                    {profile.fitnessGoal === 'Gain' && '📈 Gain Muscle'}
                    {profile.fitnessGoal === 'Maintain' && '⚖️ Maintain'}
                  </>
                ) : (
                  '-'
                )}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Role</span>
              <span className="info-value fx-pill" style={{ backgroundColor: profile.role === 'admin' ? '#C7A97A' : '#E9DFD3' }}>
                {profile.role === 'admin' ? '👑 Admin' : '👤 User'}
              </span>
            </div>
          </div>
        </div>

        {/* Activity & Subscription Card */}
        <div className="fx-card activity-card">
          <h2>Activity & Membership</h2>
          
          {/* Activity Summary */}
          <div className="activity-section">
            <h3>Activity Summary</h3>
            <div className="activity-stats">
              <div className="stat-item">
                <Flame size={20} className="stat-icon" />
                <div className="stat-info">
                  <span className="stat-label">Current Streak</span>
                  <span className="stat-value">{profile.streak || 0} days</span>
                </div>
              </div>
              <div className="stat-item">
                <Calendar size={20} className="stat-icon" />
                <div className="stat-info">
                  <span className="stat-label">Member Since</span>
                  <span className="stat-value">{formatDate(profile.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Subscription Section */}
          <div className="subscription-section">
            <h3>Membership Plan</h3>
            <div className="plan-display">
              <div className="plan-badge" data-plan="free">
                🎯 Free Plan
              </div>
              <p className="plan-description">
                Free Plan – All core features unlocked
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
