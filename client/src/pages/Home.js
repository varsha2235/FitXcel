import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Target, TrendingUp, Users } from 'lucide-react';

const Home = () => {
  return (
    <div className="fade-in fx-page">
      {/* Hero Section */}
      <section className="fx-hero mb-12">
        <div className="fx-hero-content">
          <h1 className="fx-hero-title">
            Find Your Inner Balance with <span style={{color: '#C7A97A'}}>FitXcel</span>
          </h1>
          <p className="fx-hero-text">
            Discover personalized yoga, fitness, and nutrition plans. Track your progress, maintain streaks, and achieve your wellness goals with FitXcel.
          </p>
        </div>
        <div className="hero-right" style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div className="hero-image-wrapper" style={{width: '100%', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(139,94,60,0.12)', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f0ea'}}>
            <img src="https://i.pinimg.com/1200x/77/30/60/773060b5c56e37d0a14b5f1d56b9d5df.jpg" alt="Yoga Hero" className="fx-hero-img" />
          </div>
          <div className="hero-tags" style={{display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'center'}}>
            <Link to="/exercises?type=Yoga" className="hero-tag fx-pill" style={{cursor: 'pointer', textDecoration: 'none'}}>Yoga</Link>
            <Link to="/exercises?type=Strength" className="hero-tag fx-pill" style={{cursor: 'pointer', textDecoration: 'none'}}>Strength</Link>
            <Link to="/exercises?type=Cardio" className="hero-tag fx-pill" style={{cursor: 'pointer', textDecoration: 'none'}}>Cardio</Link>
            <Link to="/exercises?type=Core" className="hero-tag fx-pill" style={{cursor: 'pointer', textDecoration: 'none'}}>Core</Link>
            <Link to="/exercises?type=Balance" className="hero-tag fx-pill" style={{cursor: 'pointer', textDecoration: 'none'}}>Balance</Link>
          </div>
        </div>
      </section>

      {/* Features Strip Section */}
      <section className="fx-section flex flex-wrap items-center justify-between mb-12" style={{padding: '2rem 1rem'}}>
        <div className="stats-strip-left" style={{flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem'}}>
          <div className="feature-item">
            <h4 style={{fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-primary)', marginBottom: '0.5rem'}}>Personalized Plans</h4>
            <p style={{color: 'var(--color-text-muted)'}}>Workouts and nutrition tailored for your goals.</p>
          </div>
          <div className="feature-item">
            <h4 style={{fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-primary)', marginBottom: '0.5rem'}}>Smart Progress Tracking</h4>
            <p style={{color: 'var(--color-text-muted)'}}>Track progress and maintain streaks easily.</p>
          </div>
          <div className="feature-item">
            <h4 style={{fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-primary)', marginBottom: '0.5rem'}}>Mind–Body Balance</h4>
            <p style={{color: 'var(--color-text-muted)'}}>Blend yoga, strength, and cardio for wellness.</p>
          </div>
        </div>
        <div className="flex gap-8 items-center">
          <div className="text-center">
            <span className="text-2xl font-bold" style={{color: 'var(--color-primary)'}}>10K+</span>
            <div className="text-sm" style={{color: 'var(--color-text-muted)'}}>Active Users</div>
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold" style={{color: 'var(--color-primary)'}}>500+</span>
            <div className="text-sm" style={{color: 'var(--color-text-muted)'}}>Workouts</div>
          </div>
          <div className="text-center">
            <span className="text-2xl font-bold" style={{color: 'var(--color-primary)'}}>100+</span>
            <div className="text-sm" style={{color: 'var(--color-text-muted)'}}>Recipes</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="fx-section mb-12" id="features">
        <h2 className="text-3xl font-bold text-center mb-12" style={{color: 'var(--color-primary)'}}>Start Your Journey</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="fx-card text-center overflow-hidden">
            <div style={{width: '100%', height: '200px', borderRadius: '12px 12px 0 0', overflow: 'hidden', marginBottom: '1rem'}}>
              <img src="https://i.pinimg.com/736x/d2/9e/3d/d29e3d49f921fdce3b05f243e86fe17b.jpg" alt="Personalized Plans" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
            <Target className="h-16 w-16 mx-auto mb-4" style={{color: 'var(--color-primary-soft)'}} />
            <h3 className="text-xl font-semibold mb-2">Personalized Plans</h3>
            <p>Get customized workout and diet recommendations based on your assessment and goals.</p>
          </div>
          <div className="fx-card text-center overflow-hidden">
            <div style={{width: '100%', height: '200px', borderRadius: '12px 12px 0 0', overflow: 'hidden', marginBottom: '1rem'}}>
              <img src="https://i.pinimg.com/736x/14/70/dc/1470dcc04f8d8f4f28662338b1b23aa2.jpg" alt="Track Progress" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
            <TrendingUp className="h-16 w-16 mx-auto mb-4" style={{color: 'var(--color-primary-soft)'}} />
            <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
            <p>Monitor your streaks, view progress graphs, and stay motivated with visual feedback.</p>
          </div>
          <div className="fx-card text-center overflow-hidden">
            <div style={{width: '100%', height: '200px', borderRadius: '12px 12px 0 0', overflow: 'hidden', marginBottom: '1rem'}}>
              <img src="https://i.pinimg.com/1200x/a2/42/dc/a242dcc6c81a28ecc32b4d90e892ce61.jpg" alt="Community Support" style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            </div>
            <Users className="h-16 w-16 mx-auto mb-4" style={{color: 'var(--color-primary-soft)'}} />
            <h3 className="text-xl font-semibold mb-2">Community Support</h3>
            <p>Connect with like-minded fitness enthusiasts and get support from our AI chatbot.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="fx-section text-center py-12">
        <h2 className="text-3xl font-bold mb-6" style={{color: 'var(--color-primary)'}}>Ready to Excel in Fitness?</h2>
        <p className="text-xl mb-8" style={{color: 'var(--color-text-muted)'}}>Join thousands of users who have transformed their lives with FitXcel.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/signup" className="fx-btn-primary">
            Get Started Free
          </Link>
          <Link to="/about" className="fx-btn-primary" style={{background: 'var(--color-primary-soft)', color: 'var(--color-primary)'}}>
            Learn More
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
