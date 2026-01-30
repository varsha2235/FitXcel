import React, { useState, useEffect } from 'react';
import { X, Play, Clock, Target, Timer } from 'lucide-react';

const ExerciseModal = ({ exercise, isOpen, onClose }) => {
  const [showVideo, setShowVideo] = useState(false);
  const [timer, setTimer] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Convert YouTube URL to embed format if needed
  const getEmbedUrl = (videoUrl) => {
    if (!videoUrl) return '';
    
    // If already an embed URL, return as is
    if (videoUrl.includes('youtube.com/embed/')) {
      return videoUrl;
    }
    
    // Extract video ID from watch URL (https://www.youtube.com/watch?v=VIDEO_ID)
    const watchMatch = videoUrl.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\n?#]+)/);
    if (watchMatch) {
      return `https://www.youtube.com/embed/${watchMatch[1]}`;
    }
    
    // If no match, assume it's a video ID
    if (videoUrl && !videoUrl.includes('/')) {
      return `https://www.youtube.com/embed/${videoUrl}`;
    }
    
    return videoUrl;
  };

  const startTimer = () => setIsTimerRunning(true);
  const stopTimer = () => setIsTimerRunning(false);
  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimer(0);
  };

  if (!isOpen) return null;

  const embedUrl = getEmbedUrl(exercise.videoUrl);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden animate-zoom-in">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{exercise.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
          {/* Media Section */}
          <div className="p-6">
            <div className="relative aspect-video bg-gray-100 dark:bg-gray-700 rounded-xl overflow-hidden mb-6">
              {showVideo ? (
                <iframe
                  src={embedUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={exercise.name}
                />
              ) : (
                <img
                  src={exercise.gifUrl || exercise.thumbnailUrl}
                  alt={exercise.name}
                  className="w-full h-full object-cover"
                />
              )}
              {!showVideo && (
                <button
                  onClick={() => setShowVideo(true)}
                  className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-40 hover:bg-opacity-60 transition-colors"
                >
                  <Play className="h-16 w-16 text-white" />
                </button>
              )}
            </div>

            {/* Exercise Details */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Description</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{exercise.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    exercise.difficulty === 'Beginner' ? 'bg-green-500 text-white' :
                    exercise.difficulty === 'Intermediate' ? 'bg-yellow-500 text-white' :
                    'bg-red-500 text-white'
                  }`}>
                    {exercise.difficulty}
                  </span>
                  <span className="px-3 py-1 rounded-full text-sm font-medium bg-primary text-white">
                    {exercise.category}
                  </span>
                </div>

                <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Clock className="h-4 w-4" />
                    <span>{exercise.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Target className="h-4 w-4" />
                    <span>{exercise.sets} sets {exercise.reps && `× ${exercise.reps}`}</span>
                  </div>
                </div>
              </div>

              {/* Timer */}
              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
                <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4 flex items-center">
                  <Timer className="h-6 w-6 mr-2" />
                  Workout Timer
                </h3>
                <div className="text-center mb-6">
                  <div className="text-4xl font-mono font-bold text-gray-800 dark:text-white mb-2">
                    {formatTime(timer)}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">HH:MM:SS</div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={isTimerRunning ? stopTimer : startTimer}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                      isTimerRunning
                        ? 'bg-red-500 text-white hover:bg-red-600'
                        : 'bg-green-500 text-white hover:bg-green-600'
                    }`}
                  >
                    {isTimerRunning ? 'Stop' : 'Start'}
                  </button>
                  <button
                    onClick={resetTimer}
                    className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-500 transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div>
              <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-3">Instructions</h3>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-6">
                <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-300">
                  {exercise.instructions.split('.').filter(step => step.trim()).map((step, index) => (
                    <li key={index} className="text-sm leading-relaxed">{step.trim()}.</li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseModal;
