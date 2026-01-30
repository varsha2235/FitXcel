import React from 'react';
import { Flame } from 'lucide-react';

const StreakBadge = ({ streak }) => {
  return (
    <div className="bg-orange-100 border border-orange-300 rounded-lg p-4 flex items-center space-x-3">
      <Flame className="h-8 w-8 text-orange-500 bounce" />
      <div>
        <h3 className="text-lg font-semibold text-orange-800">Your Streak</h3>
        <p className="text-2xl font-bold text-orange-600">{streak} days 🔥</p>
      </div>
    </div>
  );
};

export default StreakBadge;
