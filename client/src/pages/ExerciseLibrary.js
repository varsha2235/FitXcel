import React, { useState, useEffect, useContext } from 'react';
import { Search, ExternalLink, Filter, Heart, Bookmark } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { mockExercises } from '../utils/mocks';
import ExerciseCard from '../components/ExerciseCard';
import ExerciseModal from '../components/ExerciseModal';
import api from '../utils/api';
import { AuthContext } from '../contexts/AuthContext';
import '../styles/ExerciseLibrary.css';

const ExerciseLibrary = () => {
  const { user } = useContext(AuthContext);
  const [searchParams] = useSearchParams();
  
  const [query, setQuery] = useState('');
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedType, setSelectedType] = useState(() => {
    const typeParam = searchParams.get('type');
    return typeParam || 'All';
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBodyPart, setSelectedBodyPart] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [likedExercises, setLikedExercises] = useState([]);
  const [activeTab, setActiveTab] = useState('all');
  const [syncingLikes, setSyncingLikes] = useState(false);

  // Filter options
  const exerciseTypes = ['All', 'Strength', 'Cardio', 'Core', 'Yoga'];
  const bodyParts = ['All', 'Chest', 'Back', 'Legs', 'Arms', 'Shoulders', 'Core', 'Full Body'];
  const difficulties = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  // Load liked exercises on mount
  useEffect(() => {
    if (user) {
      fetchLikedExercises();
    }
  }, [user]);

  const fetchLikedExercises = async () => {
    try {
      const response = await api.get('/user/liked-videos');
      if (response.data && response.data.likedVideos) {
        setLikedExercises(response.data.likedVideos);
      }
    } catch (error) {
      console.error('Error fetching liked exercises:', error);
      // Fallback to localStorage
      try {
        const stored = localStorage.getItem('likedExercises');
        if (stored) {
          setLikedExercises(JSON.parse(stored));
        }
      } catch (err) {
        console.error('Error loading from localStorage:', err);
      }
    }
  };

  const toggleLike = async (exerciseId) => {
    try {
      setSyncingLikes(true);
      
      // Update UI immediately
      const isCurrentlyLiked = likedExercises.includes(exerciseId);
      const updated = isCurrentlyLiked
        ? likedExercises.filter(id => id !== exerciseId)
        : [...likedExercises, exerciseId];
      setLikedExercises(updated);
      localStorage.setItem('likedExercises', JSON.stringify(updated));

      // Sync with backend if user is logged in
      if (user) {
        await api.post('/user/like', { videoId: exerciseId });
      }
    } catch (error) {
      console.error('Error toggling like:', error);
      // Revert on error
      fetchLikedExercises();
    } finally {
      setSyncingLikes(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      console.warn('Please enter a search term');
      return;
    }
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(trimmed)}`;
    window.open(url, '_blank');
  };

  const handleLoadMore = () => {
    // This is no longer needed with direct YouTube links
  };

  const handleExerciseClick = (exercise) => {
    setSelectedExercise(exercise);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedExercise(null);
  };

  // Enhanced filtering
  let filteredExercises = mockExercises;

  if (selectedType !== 'All') {
    filteredExercises = filteredExercises.filter(exercise => exercise.category === selectedType);
  }

  if (selectedBodyPart !== 'All') {
    filteredExercises = filteredExercises.filter(exercise => exercise.bodyPart === selectedBodyPart);
  }

  if (selectedDifficulty !== 'All') {
    filteredExercises = filteredExercises.filter(exercise => exercise.difficulty === selectedDifficulty);
  }

  if (searchTerm.trim()) {
    const lowerSearchTerm = searchTerm.toLowerCase();
    filteredExercises = filteredExercises.filter(exercise =>
      exercise.name.toLowerCase().includes(lowerSearchTerm) ||
      exercise.description.toLowerCase().includes(lowerSearchTerm)
    );
  }

  if (activeTab === 'liked') {
    filteredExercises = filteredExercises.filter(exercise => 
      likedExercises.includes(exercise.id.toString())
    );
  }

  return (
    <div className="exercise-library-wrapper">
      <div className="exercise-library-container">
        {/* Header */}
        <div className="exercise-header">
          <h1>Exercise Library</h1>
          <p>Discover and master exercises with detailed guides and video tutorials</p>
        </div>

        {/* YouTube Search Section */}
        <section className="fx-section mb-8">
          <h2 className="fx-hero-title mb-4">Search fitness videos</h2>
          <form className="youtube-search-form" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search fitness videos (e.g., cardio, yoga, HIIT)"
              value={query}
              onChange={e => setQuery(e.target.value)}
              className="youtube-search-input"
              style={{ width: '100%', marginBottom: '0.5rem' }}
            />
            <button type="submit" className="fx-btn-primary" style={{ marginTop: '0.5rem' }}>
              Search Videos
            </button>
          </form>
        </section>

        {/* Filter/Search Section - REDESIGNED */}
        <section className="fx-section mb-8">
          {/* Section Header */}
          <div style={{ marginBottom: '2rem' }}>
            <h2 className="fx-hero-title" style={{ marginBottom: '0.5rem' }}>Browse Exercises</h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>Filter by muscle group, difficulty, or search by name</p>
          </div>

          {/* Tabs: All Exercises / Liked */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '2px solid var(--color-border-soft)', paddingBottom: '1rem' }}>
            <button
              onClick={() => setActiveTab('all')}
              style={{
                padding: '0.75rem 1.5rem',
                background: activeTab === 'all' ? 'var(--color-primary)' : 'transparent',
                color: activeTab === 'all' ? 'white' : 'var(--color-text-muted)',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              All Exercises
            </button>
            <button
              onClick={() => setActiveTab('liked')}
              style={{
                padding: '0.75rem 1.5rem',
                background: activeTab === 'liked' ? 'var(--color-primary)' : 'transparent',
                color: activeTab === 'liked' ? 'white' : 'var(--color-text-muted)',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <Bookmark size={18} />
              Liked ({likedExercises.length})
            </button>
          </div>

          {/* Filter Row 1: Exercise Types / Categories */}
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem', fontWeight: 600 }}>Category</p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', overflowX: 'auto', paddingBottom: '0.5rem' }}>
              {exerciseTypes.map(type => (
                <button
                  key={type}
                  onClick={() => setSelectedType(type)}
                  style={{
                    padding: '0.6rem 1.2rem',
                    background: selectedType === type ? 'var(--color-primary)' : 'var(--color-surface-soft)',
                    color: selectedType === type ? 'white' : 'var(--color-text-main)',
                    border: 'none',
                    borderRadius: '20px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease',
                    fontSize: '0.95rem'
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Row 2: Body Parts */}
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem', fontWeight: 600 }}>Muscle Group</p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', overflowX: 'auto', paddingBottom: '0.5rem' }}>
              {bodyParts.map(part => (
                <button
                  key={part}
                  onClick={() => setSelectedBodyPart(part)}
                  style={{
                    padding: '0.6rem 1.2rem',
                    background: selectedBodyPart === part ? 'var(--color-primary)' : 'var(--color-surface-soft)',
                    color: selectedBodyPart === part ? 'white' : 'var(--color-text-main)',
                    border: 'none',
                    borderRadius: '20px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    whiteSpace: 'nowrap',
                    transition: 'all 0.2s ease',
                    fontSize: '0.95rem'
                  }}
                >
                  {part}
                </button>
              ))}
            </div>
          </div>

          {/* Filter Row 3: Difficulty */}
          <div style={{ marginBottom: '1.5rem' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem', fontWeight: 600 }}>Difficulty</p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {difficulties.map(diff => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  style={{
                    padding: '0.6rem 1.2rem',
                    background: selectedDifficulty === diff ? 'var(--color-primary)' : 'var(--color-surface-soft)',
                    color: selectedDifficulty === diff ? 'white' : 'var(--color-text-main)',
                    border: 'none',
                    borderRadius: '20px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    fontSize: '0.95rem'
                  }}
                >
                  {diff}
                </button>
              ))}
            </div>
          </div>

          {/* Search Bar */}
          <div style={{ marginTop: '2rem' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '0.75rem', fontWeight: 600 }}>Search Exercises</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--color-surface-soft)', borderRadius: '12px', padding: '0.75rem 1rem', border: '2px solid transparent', transition: 'border-color 0.2s ease' }}>
              <Search size={20} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
              <input
                type="text"
                placeholder="Search by name or description..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  width: '100%',
                  color: 'var(--color-text-main)',
                  fontSize: '1rem'
                }}
              />
            </div>
          </div>
        </section>

        {/* Exercises Grid - RESPONSIVE */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', margin: '2rem 0' }}>
          {filteredExercises.map((exercise) => (
            <div
              key={exercise.id}
              className="fx-card"
              style={{
                cursor: 'pointer',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 24px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'var(--shadow-card)';
              }}
            >
              <div style={{position: 'relative', borderRadius: '16px', overflow: 'hidden', marginBottom: '1rem', height: '200px'}}>
                <img src={exercise.thumbnailUrl} alt={exercise.name} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                <div style={{position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '0.5rem', zIndex: 2}}>
                  <span style={{padding: '0.4rem 0.8rem', background: 'rgba(139, 94, 60, 0.95)', color: 'white', borderRadius: '16px', fontSize: '0.8rem', fontWeight: 600}}>{exercise.difficulty}</span>
                  <span style={{padding: '0.4rem 0.8rem', background: 'rgba(217, 185, 155, 0.95)', color: '#2B2620', borderRadius: '16px', fontSize: '0.8rem', fontWeight: 600}}>{exercise.category}</span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLike(exercise.id.toString());
                  }}
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    background: likedExercises.includes(exercise.id.toString()) ? '#E74C3C' : 'rgba(255,255,255,0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 3,
                    transition: 'all 0.2s ease'
                  }}
                  title={likedExercises.includes(exercise.id.toString()) ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <Heart
                    size={20}
                    style={{
                      fill: likedExercises.includes(exercise.id.toString()) ? '#E74C3C' : 'none',
                      color: likedExercises.includes(exercise.id.toString()) ? '#E74C3C' : 'var(--color-primary)'
                    }}
                  />
                </button>
              </div>
              <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                <h3 style={{fontWeight: 700, fontSize: '1.15rem', color: 'var(--color-text-main)', marginBottom: '0.5rem', lineHeight: 1.3}}>{exercise.name}</h3>
                <p style={{color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '1rem', lineHeight: 1.5, flex: 1}}>{exercise.description}</p>
                <div style={{display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem'}}>
                  {exercise.sets && <span style={{padding: '0.4rem 0.8rem', background: 'var(--color-surface-soft)', color: 'var(--color-primary)', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 500}}>{exercise.sets} sets</span>}
                  {exercise.reps && <span style={{padding: '0.4rem 0.8rem', background: 'var(--color-surface-soft)', color: 'var(--color-primary)', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 500}}>{exercise.reps} reps</span>}
                  {exercise.duration && <span style={{padding: '0.4rem 0.8rem', background: 'var(--color-surface-soft)', color: 'var(--color-primary)', borderRadius: '8px', fontSize: '0.85rem', fontWeight: 500}}>{exercise.duration}</span>}
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleExerciseClick(exercise);
                  }}
                  style={{marginTop: 'auto', padding: '0.75rem 1.5rem', background: 'var(--color-primary)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', transition: 'background 0.2s ease'}}
                  onMouseEnter={(e) => e.target.style.background = '#6B4530'}
                  onMouseLeave={(e) => e.target.style.background = 'var(--color-primary)'}
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredExercises.length === 0 && (
          <div className="no-exercises">
            <div className="no-exercises-icon"> </div>
            <p>No exercises match your filters. Try adjusting your search!</p>
          </div>
        )}

        {/* Exercise Modal */}
        <ExerciseModal
          exercise={selectedExercise}
          isOpen={isModalOpen}
          onClose={closeModal}
        />
      </div>
    </div>
  );
};

export default ExerciseLibrary;
