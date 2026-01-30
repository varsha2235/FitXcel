import React, { useState } from 'react';
import { Play, Heart, Clock, Target } from 'lucide-react';

const ExerciseCard = ({ exercise, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const handleFavorite = (e) => {
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    // TODO: Add toast notification
  };

  return (
    <div
      className="fx-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick(exercise)}
      style={{ cursor: 'pointer', position: 'relative', minHeight: '340px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
    >
      <div style={{position: 'relative'}}>
        <img
          src={isHovered && exercise.gifUrl ? exercise.gifUrl : exercise.thumbnailUrl}
          alt={exercise.name}
          style={{width: '100%', height: '180px', objectFit: 'cover', borderRadius: '18px'}}
          loading="lazy"
        />
        <div style={{position: 'absolute', top: '18px', left: '18px', display: 'flex', gap: '0.5em'}}>
          <span className="fx-pill" style={{fontSize: '0.95em'}}>{exercise.difficulty}</span>
          <span className="fx-pill" style={{fontSize: '0.95em'}}>{exercise.category}</span>
        </div>
        <button
          onClick={handleFavorite}
          className={`fx-like-btn${isFavorite ? ' liked' : ''}`}
          title={isFavorite ? 'Unlike' : 'Like'}
          style={{top: '18px', right: '18px'}}
        >
          <span style={{fontSize: '1.3em'}}>{isFavorite ? '❤️' : '🤍'}</span>
        </button>
      </div>
      <div style={{padding: '1.2em 0 0 0'}}>
        <h3 style={{fontWeight: 700, fontSize: '1.2em', color: 'var(--color-text-main)', marginBottom: '0.5em'}}>{exercise.name}</h3>
        <p style={{color: 'var(--color-text-muted)', fontSize: '1em', marginBottom: '1em'}}>{exercise.description}</p>
        <div style={{display: 'flex', gap: '1.2em', flexWrap: 'wrap', marginBottom: '1em'}}>
          {exercise.sets && <span className="fx-pill" style={{background: 'var(--color-surface-soft)', color: 'var(--color-primary)', fontSize: '0.95em'}}>{exercise.sets} sets</span>}
          {exercise.reps && <span className="fx-pill" style={{background: 'var(--color-surface-soft)', color: 'var(--color-primary)', fontSize: '0.95em'}}>{exercise.reps} reps</span>}
          {exercise.duration && <span className="fx-pill" style={{background: 'var(--color-surface-soft)', color: 'var(--color-primary)', fontSize: '0.95em'}}>{exercise.duration}</span>}
        </div>
      </div>
    </div>
  );
};

export default ExerciseCard;
