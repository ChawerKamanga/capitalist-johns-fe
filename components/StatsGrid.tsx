import React from 'react';

export const StatsGrid = () => {
  return (
    <div className="stats-grid-container grid grid-cols-1 md:grid-cols-4">
      {/* Startups & SMEs Supported */}
      <div className="stats-grid-item text-center py-12">
        <div className="stats-number mb-4">
          61+
        </div>
        <div className="stats-label">
          Startups & SMEs Supported
        </div>
      </div>

      {/* Capital Raised */}
      <div className="stats-grid-item text-center py-12">
        <div className="stats-number mb-4">
          $2.8 M+
        </div>
        <div className="stats-label">
          Capital Raised by Clients
        </div>
      </div>

      {/* Industries Served */}
      <div className="stats-grid-item text-center py-12">
        <div className="stats-number mb-4">
          6+
        </div>
        <div className="stats-label">
          Industries Served
        </div>
      </div>

      {/* Countries Served */}
      <div className="stats-grid-item text-center py-12">
        <div className="stats-number mb-4">
          8+
        </div>
        <div className="stats-label">
          Countries Across Sub-Saharan Africa
        </div>
      </div>
    </div>
  );
};
