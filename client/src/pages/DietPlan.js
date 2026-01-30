import React, { useState } from 'react';
import { Apple, Coffee, Sun, Moon, Search, X, Play } from 'lucide-react';
import { mockDietPlan, mockDietRecipes } from '../utils/mocks';
import '../styles/DietPlan.css';

const getYoutubeVideoId = (url) => {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/embed\/|youtu\.be\/|youtube\.com\/watch\?v=)([^&\n?#]+)/);
  return match ? match[1] : null;
};

const DietPlan = () => {
  const [selectedRecipeType, setSelectedRecipeType] = useState('All');
  const [recipeSearch, setRecipeSearch] = useState('');
  const [youtubeQuery, setYoutubeQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const mealIcons = {
    breakfast: Coffee,
    lunch: Sun,
    dinner: Moon,
    snacks: Apple
  };

  let filteredRecipes = mockDietRecipes;
  if (selectedRecipeType !== 'All') {
    filteredRecipes = filteredRecipes.filter(recipe => recipe.type === selectedRecipeType);
  }
  if (recipeSearch.trim()) {
    const searchTerm = recipeSearch.toLowerCase();
    filteredRecipes = filteredRecipes.filter(recipe => 
      recipe.name.toLowerCase().includes(searchTerm) || 
      (recipe.description && recipe.description.toLowerCase().includes(searchTerm))
    );
  }

  const openRecipeVideo = (recipe) => {
    setSelectedRecipe(recipe);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedRecipe(null);
  };

  const handleYoutubeSearch = (e) => {
    e.preventDefault();
    const trimmed = youtubeQuery.trim();
    if (!trimmed) {
      console.warn('Please enter a search term');
      return;
    }
    const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(trimmed)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fx-page fade-in">
      <section className="fx-section mb-8">
        <h2 className="fx-hero-title mb-4">Search diet recipes and healthy videos</h2>
        <form className="youtube-search-form" onSubmit={handleYoutubeSearch}>
          <input
            type="text"
            placeholder="Search healthy diet videos on YouTube..."
            value={youtubeQuery}
            onChange={e => setYoutubeQuery(e.target.value)}
            className="youtube-search-input"
            style={{ width: '100%', marginBottom: '0.5rem' }}
          />
          <button type="submit" className="fx-btn-primary" style={{ marginTop: '0.5rem' }}>
            Search on YouTube
          </button>
        </form>
      </section>

      <section className="fx-section mb-8">
        <h2 className="fx-hero-title mb-2">Healthy Recipes</h2>
        <div className="flex gap-2 mb-4">
          <Search className="text-xl text-[#7B4F2A]" />
          <input
            type="text"
            placeholder="Search recipes..."
            value={recipeSearch}
            onChange={(e) => setRecipeSearch(e.target.value)}
            className="fx-pill"
            style={{minWidth: '220px'}}
          />
        </div>
        <div className="flex flex-wrap gap-2 mb-4">
          {['All', 'Veg', 'Non-Veg', 'Vegan', 'Healthy'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedRecipeType(type)}
              className={`fx-pill${selectedRecipeType === type ? ' selected' : ''}`}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="recipes-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', margin: '2rem 0'}}>
          {filteredRecipes.length > 0 ? (
            filteredRecipes.map((recipe) => (
              <div key={recipe.id} className="fx-card" style={{position: 'relative', minHeight: '320px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between'}}>
                <div style={{position: 'relative'}}>
                  <img
                    src={recipe.image}
                    alt={recipe.name}
                    style={{width: '100%', height: '160px', objectFit: 'cover', borderRadius: '18px'}}
                  />
                  <div style={{position: 'absolute', top: '18px', left: '18px', display: 'flex', gap: '0.5em'}}>
                    <span className="fx-pill" style={{fontSize: '0.95em'}}>{recipe.type}</span>
                    <span className="fx-pill" style={{fontSize: '0.95em'}}>{recipe.category}</span>
                  </div>
                </div>
                <div style={{padding: '1.2em 0 0 0'}}>
                  <h3 style={{fontWeight: 700, fontSize: '1.2em', color: 'var(--color-text-main)', marginBottom: '0.5em'}}>{recipe.name}</h3>
                  <p style={{color: 'var(--color-text-muted)', fontSize: '1em', marginBottom: '1em'}}>{recipe.description}</p>
                  <div style={{display: 'flex', gap: '1.2em', flexWrap: 'wrap', marginBottom: '1em'}}>
                    <span className="fx-pill" style={{background: 'var(--color-surface-soft)', color: 'var(--color-primary)', fontSize: '0.95em'}}>
                      {recipe.prepTime && `${recipe.prepTime} | ${recipe.servings} serving${recipe.servings > 1 ? 's' : ''} | ${recipe.calories}`}
                    </span>
                  </div>
                  <button 
                    onClick={() => openRecipeVideo(recipe)}
                    className="fx-btn-primary"
                    style={{fontSize: '0.95em', padding: '0.6em 1.4em'}}
                  >
                    <Play size={16} />
                    View Recipe Video
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-recipes-message">
              <p>No recipes found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      <section className="fx-section mb-8">
        <h2 className="fx-hero-title mb-4">Daily Meal Plan</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(mockDietPlan).map(([mealType, items]) => {
            const IconComponent = mealIcons[mealType] || Apple;
            return (
              <div key={mealType} className="fx-card">
                <div className="flex items-center gap-2 mb-2">
                  <IconComponent size={20} className="text-[#7B4F2A]" />
                  <h3 className="font-semibold">{mealType.charAt(0).toUpperCase() + mealType.slice(1)}</h3>
                </div>
                <div className="space-y-1">
                  {items.slice(0, 2).map((item, index) => (
                    <div key={index} className="text-sm">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.calories} cal</p>
                    </div>
                  ))}
                </div>
                <p className="text-sm font-semibold mt-2 pt-2 border-t">Total: {items.reduce((sum, item) => sum + item.calories, 0)} cal</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Nutrition Overview Section */}
      <section className="fx-section mb-8">
        <h2 className="fx-hero-title mb-4">Nutrition Overview</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <p className="text-lg text-[#6E6257] mb-4">
              Proper nutrition is the foundation of a healthy lifestyle. Understanding and balancing macronutrients and micronutrients ensures your body gets what it needs to function optimally.
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[#8B5E3C] font-bold">•</span>
                <div>
                  <h4 className="font-semibold text-[#2B2620]">Protein</h4>
                  <p className="text-sm text-[#6E6257]">Essential for muscle repair and growth. Aim for 1.2-2.0g per kg of body weight.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8B5E3C] font-bold">•</span>
                <div>
                  <h4 className="font-semibold text-[#2B2620]">Carbohydrates</h4>
                  <p className="text-sm text-[#6E6257]">Primary energy source. Focus on complex carbs for sustained energy.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8B5E3C] font-bold">•</span>
                <div>
                  <h4 className="font-semibold text-[#2B2620]">Healthy Fats</h4>
                  <p className="text-sm text-[#6E6257]">Support hormone production and nutrient absorption.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#8B5E3C] font-bold">•</span>
                <div>
                  <h4 className="font-semibold text-[#2B2620]">Hydration</h4>
                  <p className="text-sm text-[#6E6257]">Drink 2-3 liters of water daily for optimal bodily functions.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <div className="fx-card text-center w-full">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4">
                  <h3 className="text-2xl font-bold text-[#8B5E3C]">30%</h3>
                  <p className="text-sm text-[#6E6257]">Protein</p>
                </div>
                <div className="p-4">
                  <h3 className="text-2xl font-bold text-[#8B5E3C]">40%</h3>
                  <p className="text-sm text-[#6E6257]">Carbs</p>
                </div>
                <div className="p-4">
                  <h3 className="text-2xl font-bold text-[#8B5E3C]">30%</h3>
                  <p className="text-sm text-[#6E6257]">Fats</p>
                </div>
                <div className="p-4">
                  <h3 className="text-2xl font-bold text-[#8B5E3C]">8+</h3>
                  <p className="text-sm text-[#6E6257]">Glasses Water</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nutrition Tips Section */}
      <section className="fx-section mb-8">
        <h2 className="fx-hero-title mb-4">Nutrition Tips</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="fx-card">
            <h3 className="font-bold text-[#8B5E3C] mb-2">Stay Hydrated</h3>
            <p className="text-sm text-[#6E6257]">Drink water consistently throughout the day. Proper hydration boosts metabolism and energy levels.</p>
          </div>
          <div className="fx-card">
            <h3 className="font-bold text-[#8B5E3C] mb-2">Protein in Every Meal</h3>
            <p className="text-sm text-[#6E6257]">Include a protein source at every meal to maintain muscle and feel fuller longer.</p>
          </div>
          <div className="fx-card">
            <h3 className="font-bold text-[#8B5E3C] mb-2">Limit Processed Foods</h3>
            <p className="text-sm text-[#6E6257]">Minimize sugar and processed foods. Choose whole, natural foods whenever possible.</p>
          </div>
          <div className="fx-card">
            <h3 className="font-bold text-[#8B5E3C] mb-2">Colorful Vegetables</h3>
            <p className="text-sm text-[#6E6257]">Eat a variety of colorful vegetables for different micronutrients and antioxidants.</p>
          </div>
          <div className="fx-card">
            <h3 className="font-bold text-[#8B5E3C] mb-2">Meal Timing</h3>
            <p className="text-sm text-[#6E6257]">Eat balanced meals every 3-4 hours to maintain stable blood sugar and energy.</p>
          </div>
          <div className="fx-card">
            <h3 className="font-bold text-[#8B5E3C] mb-2">Plan Ahead</h3>
            <p className="text-sm text-[#6E6257]">Meal prep on weekends to stay on track with your nutrition goals all week long.</p>
          </div>
        </div>
      </section>

      {isModalOpen && selectedRecipe && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={closeModal}>
              <X size={24} />
            </button>
            <h2 className="modal-title">{selectedRecipe.name}</h2>
            {getYoutubeVideoId(selectedRecipe.videoUrl) ? (
              <div className="video-container">
                <iframe
                  width="100%"
                  height="500"
                  src={`https://www.youtube.com/embed/${getYoutubeVideoId(selectedRecipe.videoUrl)}`}
                  title={selectedRecipe.name}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            ) : (
              <div className="no-video-message">
                <p>Video not available</p>
                <a href={selectedRecipe.videoUrl} target="_blank" rel="noopener noreferrer" className="external-link">
                  Watch on YouTube
                </a>
              </div>
            )}
            <div className="modal-recipe-info">
              <p className="modal-description">{selectedRecipe.description}</p>
              <div className="modal-meta">
                <span>â±ï¸ {selectedRecipe.prepTime}</span>
                <span>ðŸ½ï¸ {selectedRecipe.servings}</span>
                <span>ðŸ”¥ {selectedRecipe.calories} cal</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DietPlan;
