import React from 'react';

export const HeroSection = () => {
  return (
    <div className="hero-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
      <div className="text-center">
        {/* Main Heading */}
        <h1 className="hero-main-heading text-gray-900 mb-8">
          Design. Fund. Scale.
        </h1>

        {/* Subheading */}
        <p className="hero-subheading text-gray-700 max-w-5xl mx-auto mb-12">
          We help startups, SMEs, and mission-driven organizations across Sub-Saharan Africa
          design impactful business models, raise capital, and scale with purpose.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="btn-explore cursor-pointer border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 transition-colors">
            Explore Biz Wizard
          </button>
          <button className="btn-discovery cursor-pointer bg-brand-primary text-white hover:bg-brand-primary-hover transition-colors border-brand-primary">
            Book a Discovery Call
          </button>
        </div>
      </div>
    </div>
  );
};
