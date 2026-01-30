import React, { useState, useEffect, useContext } from 'react';
import { Dumbbell, LogIn, Apple, MessageSquare, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroBanner from '../components/HeroBanner';
import Carousel from '../components/Carousel';
import { AuthContext } from '../contexts/AuthContext';
import { mockExercises } from '../utils/mocks';
import api from '../utils/api';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const motivationalQuotes = [
  "The only bad workout is the one that didn't happen!",
  "Your body is your temple, keep it strong!",
  "Success is the sum of small efforts repeated day in and day out.",
  "Don't wish for it, work for it!",
  "Sweat is just liquid motivation!",
  "The pain you feel today will be the strength you feel tomorrow.",
  "Every rep counts, keep pushing!",
  "You are stronger than you think!",
  "Great things never came from comfort zones.",
  "Your health is your wealth!",
  "Discipline equals freedom!",
  "Results happen over time, not overnight."
];

const Dashboard = ({ user }) => {
  const { user: authUser } = useContext(AuthContext);
  const [streak, setStreak] = useState(0);
  const [showStreakPopup, setShowStreakPopup] = useState(false);
  const [previousStreak, setPreviousStreak] = useState(0);
  const [loading, setLoading] = useState(true);
  const [randomQuote, setRandomQuote] = useState('');
  const [isFirstLogin, setIsFirstLogin] = useState(false);

  // Fetch streak from backend (single source of truth)
  useEffect(() => {
    const fetchStreakFromBackend = async () => {
      try {
        const response = await api.get('/user/me');
        const backendStreak = response.data.streak || 0;
        const lastLogin = response.data.lastLogin;
        
        // Determine if this is first login (no lastLogin value means never logged in before)
        setIsFirstLogin(!lastLogin);
        
        // Get previously stored streak for comparison
        const storedStreak = parseInt(localStorage.getItem('fitxcel_currentStreak'), 10) || 0;
        setPreviousStreak(storedStreak);
        
        // Set streak from backend
        setStreak(backendStreak);
        
        // Update localStorage with backend value
        localStorage.setItem('fitxcel_currentStreak', backendStreak.toString());
        
        // Show popup if streak increased
        if (backendStreak > storedStreak) {
          setShowStreakPopup(true);
          setTimeout(() => setShowStreakPopup(false), 3000);
        }
      } catch (err) {
        console.error('Failed to fetch streak from backend:', err);
        // Fallback to localStorage if backend fails
        const storedStreak = parseInt(localStorage.getItem('fitxcel_currentStreak'), 10) || 1;
        setStreak(storedStreak);
        setIsFirstLogin(false); // Default to not first login if fetch fails
      } finally {
        setLoading(false);
      }
    };

    if (authUser) {
      fetchStreakFromBackend();
    } else {
      setLoading(false);
    }
  }, [authUser]);

  // Set random quote on mount
  useEffect(() => {
    setRandomQuote(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);
  }, []);

  // Workout data - time-of-day based
  const todaysWorkout = [
    {
      period: 'Morning',
      focus: 'Light cardio & mobility',
      exercises: [
        { name: 'Warm-up jog', duration: '10 min' },
        { name: 'Dynamic stretching', duration: '5 min' }
      ]
    },
    {
      period: 'Afternoon',
      focus: 'Strength training: upper body',
      exercises: [
        { name: 'Bench press', sets: '4', reps: '8-10' },
        { name: 'Pull-ups', sets: '3', reps: '8-12' }
      ]
    },
    {
      period: 'Evening',
      focus: 'Core & flexibility',
      exercises: [
        { name: 'Plank variations', duration: '3 × 1 min' },
        { name: 'Yoga flow', duration: '15 min' }
      ]
    }
  ];

  const navigationCards = [
    { title: 'Exercises', icon: Dumbbell, path: '/exercises', description: 'Browse workouts' },
    { title: 'Diet Plan', icon: Apple, path: '/diet', description: 'Meal planning' },
    { title: 'Profile', icon: LogIn, path: '/profile', description: 'Your profile' },
    { title: 'Contact', icon: MessageSquare, path: '/contact', description: 'Get support' },
  ];

  const chartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Calories Burned',
        data: [450, 520, 380, 600, 480, 550, 420],
        backgroundColor: '#C7A97A',
        borderColor: '#7B4F2A',
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: '#3d2c1a',
          font: { size: 12, weight: 600 },
          padding: 20,
        },
      },
      tooltip: {
        backgroundColor: '#7B4F2A',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: '#C7A97A',
        borderWidth: 1,
        cornerRadius: 8,
      },
    },
    scales: {
      y: {
        grid: { color: '#E9DFD3', drawBorder: false },
        ticks: { color: '#6D6258', font: { size: 11 } },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#6D6258', font: { size: 11 } },
      },
    },
  };

  const renderExerciseCard = (exercise) => (
    <div className="fx-card">
      <div style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', marginBottom: '1.2rem' }}>
        <img
          src={exercise.thumbnailUrl}
          alt={exercise.name}
          style={{ width: '100%', height: '160px', objectFit: 'cover' }}
          loading="lazy"
        />
        <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', display: 'flex', gap: '0.5rem', zIndex: 2 }}>
          <span className="fx-pill" style={{ fontSize: '0.85em' }}>{exercise.difficulty}</span>
          <span className="fx-pill" style={{ fontSize: '0.85em' }}>{exercise.category}</span>
        </div>
      </div>
      <h3 style={{ fontWeight: 700, fontSize: '1.1em', color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>{exercise.name}</h3>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95em', marginBottom: '1rem', lineHeight: 1.5 }}>{exercise.description}</p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
        {exercise.duration && <span className="fx-pill" style={{ fontSize: '0.9em' }}>{exercise.duration}</span>}
        {exercise.sets && <span className="fx-pill" style={{ fontSize: '0.9em' }}>{exercise.sets} sets</span>}
        {exercise.reps && <span className="fx-pill" style={{ fontSize: '0.9em' }}>{exercise.reps} reps</span>}
      </div>
    </div>
  );

  if (loading) {
    return <div style={{ textAlign: 'center', padding: '3rem', fontSize: '1.1rem', color: 'var(--color-text-muted)' }}>Loading dashboard...</div>;
  }

  return (
    <div className="fx-page">
      {/* Header & Greeting */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--color-primary)', marginBottom: '0.75rem' }}>
          👋 {isFirstLogin ? 'Welcome' : 'Welcome'}, {authUser?.name?.split(' ')[0] || 'User'}!
        </h1>
        <p style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', fontStyle: 'italic', marginBottom: '1rem' }}>
          {randomQuote}
        </p>
      </div>

      {/* Hero Banner */}
      <div style={{ marginBottom: '3rem' }}>
        <HeroBanner />
      </div>

      {/* Streak Card - Premium Style */}
      <div className="fx-section" style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '0.5rem' }}>Your Streak</p>
            <h2 style={{ fontSize: '3.5rem', fontWeight: 800, color: 'var(--color-primary)', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {streak}
              <Flame size={40} style={{ color: '#E67E22' }} fill="#E67E22" />
            </h2>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginTop: '0.5rem' }}>Keep your daily activity to maintain your streak.</p>
          </div>
        </div>
      </div>

      {/* Streak Celebration Popup */}
      {showStreakPopup && (
        <div style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1000,
          animation: 'slideIn 0.3s ease-out'
        }}>
          <div className="fx-card" style={{
            background: 'linear-gradient(135deg, #8B5E3C 0%, #D9B99B 100%)',
            color: 'white',
            padding: '2rem',
            textAlign: 'center',
            borderRadius: '16px',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
            minWidth: '300px'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔥</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 800, margin: '0 0 0.5rem 0' }}>Great Job!</h3>
            <p style={{ fontSize: '1.2rem', margin: '0.5rem 0' }}>You're on a {streak}-day streak!</p>
            <p style={{ fontSize: '0.95rem', opacity: 0.9 }}>Keep up the amazing work!</p>
          </div>
        </div>
      )}

      {/* Quick Navigation */}
      <div className="fx-section" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '1.5rem', marginTop: 0 }}>Quick Navigation</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {navigationCards.map((card) => (
            <Link key={card.title} to={card.path} style={{ textDecoration: 'none' }}>
              <div className="fx-card" style={{ cursor: 'pointer', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--color-surface-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <card.icon size={32} style={{ color: 'var(--color-primary)' }} />
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '0.5rem' }}>{card.title}</h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>{card.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Weekly Progress Chart */}
      <div className="fx-section" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.5rem', marginTop: 0 }}>Weekly Progress</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '1rem', marginBottom: '1.5rem' }}>Calories burned</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'center' }}>
          <div style={{ height: '300px' }}>
            <Bar data={chartData} options={chartOptions} />
          </div>
          <div className="fx-card" style={{ height: '300px', display: 'flex', flexDirection: 'column', justifyContent: 'space-around' }}>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary)', margin: 0 }}>5</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginTop: '0.5rem' }}>Workouts This Week</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary)', margin: 0 }}>2,780</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginTop: '0.5rem' }}>Total Calories Burned</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--color-primary)', margin: 0 }}>3.5h</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginTop: '0.5rem' }}>Total Workout Time</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Videos - Exercise Carousel */}
      {[
        { name: 'Yoga', category: 'Yoga' },
        { name: 'Cardio', category: 'Cardio' },
      ].map((cat) => {
        const exercises = mockExercises.filter(e => e.category === cat.category).slice(0, 8);
        return exercises.length > 0 ? (
          <div key={cat.category} className="fx-section" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '1.5rem', marginTop: 0 }}>
              {cat.name} Sessions
            </h2>
            <Carousel
              items={exercises}
              renderItem={renderExerciseCard}
              itemsPerView={4}
            />
          </div>
        ) : null;
      })}

      {/* Strength Training Carousel - BEFORE Today's Workout */}
      {mockExercises.filter(e => e.category === 'Strength').length > 0 && (
        <div className="fx-section" style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '1.5rem', marginTop: 0 }}>Strength Training</h2>
          <Carousel
            items={mockExercises.filter(e => e.category === 'Strength').slice(0, 8)}
            renderItem={renderExerciseCard}
            itemsPerView={4}
          />
        </div>
      )}

      {/* Today's Workout - Time-of-day based */}
      <div className="fx-section" style={{ marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '1.5rem', marginTop: 0 }}>Today's Workout</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {todaysWorkout.map((block, idx) => (
            <div key={idx} className="fx-card">
              <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.5rem', marginTop: 0 }}>{block.period}</h3>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '1rem' }}>{block.focus}</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {block.exercises.map((ex, i) => (
                  <div key={i} style={{ paddingBottom: '0.75rem', borderBottom: i < block.exercises.length - 1 ? '1px solid var(--color-border-soft)' : 'none' }}>
                    <p style={{ fontWeight: 600, color: 'var(--color-text-main)', marginBottom: '0.25rem' }}>{ex.name}</p>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
                      {ex.sets ? `${ex.sets} sets × ${ex.reps}` : ex.duration}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
