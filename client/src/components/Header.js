import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Dumbbell, LogOut, Sun, Moon } from 'lucide-react';
import { AuthContext } from '../contexts/AuthContext';
import { useTheme } from '../contexts/ThemeContext';

const Header = () => {
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="bg-[#F5E9DD] dark:bg-gray-800 shadow-lg transition-colors border-b border-[#D9B99B]">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <Dumbbell className="h-8 w-8 text-[#8B5E3C]" />
          <span className="text-2xl font-bold text-[#8B5E3C]">FitXcel</span>
        </Link>
        <nav className="flex items-center space-x-6">
          <Link to="/" className="text-[#6E6257] dark:text-gray-300 hover:text-[#8B5E3C] transition-colors font-medium">Home</Link>
          <Link to="/contact" className="text-[#6E6257] dark:text-gray-300 hover:text-[#8B5E3C] transition-colors font-medium">Contact</Link>
          {user ? (
            <>
              {user.role === 'admin' ? (
                <Link to="/admin/dashboard" className="bg-[#8B5E3C] text-white px-4 py-2 rounded-lg hover:bg-[#6B4530] transition-colors font-semibold">
                  Admin Panel
                </Link>
              ) : (
                <>
                  <Link to="/dashboard" className="text-[#6E6257] dark:text-gray-300 hover:text-[#8B5E3C] transition-colors font-medium">Dashboard</Link>
                  <Link to="/exercises" className="text-[#6E6257] dark:text-gray-300 hover:text-[#8B5E3C] transition-colors font-medium">Exercises</Link>
                  <Link to="/diet" className="text-[#6E6257] dark:text-gray-300 hover:text-[#8B5E3C] transition-colors font-medium">Diet</Link>
                  <Link to="/profile" className="text-[#6E6257] dark:text-gray-300 hover:text-[#8B5E3C] transition-colors font-medium">Profile</Link>
                </>
              )}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-[#E8DCC8] dark:bg-gray-700 hover:bg-[#D9B99B] dark:hover:bg-gray-600 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
              <button onClick={handleLogout} className="flex items-center space-x-1 text-[#6E6257] dark:text-gray-300 hover:text-red-500 transition-colors font-medium">
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-[#E8DCC8] dark:bg-gray-700 hover:bg-[#D9B99B] dark:hover:bg-gray-600 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </button>
              <Link to="/login" className="text-[#6E6257] dark:text-gray-300 hover:text-[#8B5E3C] transition-colors font-medium">Login</Link>
              <Link to="/signup" className="bg-[#8B5E3C] text-white px-4 py-2 rounded-lg hover:bg-[#6B4530] transition-colors font-semibold">Sign Up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Header;
