import React from 'react';
import { Heart, Target, Users, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="fx-page space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-[#2B2620] mb-4">About FitXcel</h1>
        <p className="text-xl text-[#6E6257] max-w-2xl mx-auto">
          Empowering your fitness journey with AI-powered personalized plans and community support
        </p>
      </div>

      <div className="fx-section rounded-lg">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-[#8B5E3C] mb-4">Our Mission</h2>
          <p className="text-lg text-[#6E6257] max-w-3xl mx-auto">
            FitXcel is dedicated to making fitness accessible, personalized, and enjoyable for everyone.
            We believe that with the right guidance and motivation, anyone can achieve their health and fitness goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="text-center">
            <Heart className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#8B5E3C] mb-2">Passionate</h3>
            <p className="text-[#6E6257]">We're passionate about helping people live healthier lives</p>
          </div>
          <div className="text-center">
            <Target className="h-12 w-12 text-[#8B5E3C] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#8B5E3C] mb-2">Personalized</h3>
            <p className="text-[#6E6257]">AI-driven recommendations tailored to your unique needs</p>
          </div>
          <div className="text-center">
            <Users className="h-12 w-12 text-[#D9B99B] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#8B5E3C] mb-2">Community</h3>
            <p className="text-[#6E6257]">Supportive community to keep you motivated</p>
          </div>
          <div className="text-center">
            <Award className="h-12 w-12 text-[#F2C94C] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#8B5E3C] mb-2">Results</h3>
            <p className="text-[#6E6257]">Proven methods for real, sustainable results</p>
          </div>
        </div>

        <div className="border-t border-[#D9B99B] pt-8">
          <h3 className="text-2xl font-bold text-[#8B5E3C] mb-4">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#8B5E3C] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">1</div>
              <h4 className="text-lg font-semibold text-[#8B5E3C] mb-2">Assess</h4>
              <p className="text-[#6E6257]">Take our comprehensive fitness assessment to understand your current level and goals</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#D9B99B] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">2</div>
              <h4 className="text-lg font-semibold text-[#8B5E3C] mb-2">Personalize</h4>
              <p className="text-[#6E6257]">Receive AI-generated workout and diet plans customized to your preferences</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#8B5E3C] text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">3</div>
              <h4 className="text-lg font-semibold text-[#8B5E3C] mb-2">Excel</h4>
              <p className="text-[#6E6257]">Track your progress, maintain streaks, and achieve your fitness goals</p>
            </div>
          </div>
        </div>
      </div>

      <div className="fx-section rounded-lg">
        <h2 className="text-3xl font-bold text-[#8B5E3C] mb-6 text-center">Meet Our Team</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-[#8B5E3C] to-[#D9B99B] rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">AI</span>
            </div>
            <h3 className="text-xl font-semibold text-[#8B5E3C] mb-2">AI Assistant</h3>
            <p className="text-[#6E6257]">Powered by advanced AI to provide personalized recommendations</p>
          </div>
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-[#D9B99B] to-[#8B5E3C] rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">FT</span>
            </div>
            <h3 className="text-xl font-semibold text-[#8B5E3C] mb-2">Fitness Experts</h3>
            <p className="text-[#6E6257]">Certified trainers and nutritionists guide our content</p>
          </div>
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-[#8B5E3C] to-[#D9B99B] rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">CM</span>
            </div>
            <h3 className="text-xl font-semibold text-[#8B5E3C] mb-2">Community</h3>
            <p className="text-[#6E6257]">Thousands of users supporting each other on their journeys</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
