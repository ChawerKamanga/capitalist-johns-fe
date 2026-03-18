"use client";

import React, { useState } from 'react';
import { X } from 'lucide-react';

export default function NewsletterBanner() {
  const [showNewsletter, setShowNewsletter] = useState(true);

  if (!showNewsletter) return null;

  return (
    <div className="bg-brand-primary text-white py-3 px-4 relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <p className="newsletter-text">
          Subscribe to our Newsletter to get insights on African markets
        </p>

        <button
          onClick={() => setShowNewsletter(false)}
          className="ml-4 hover:bg-white/10 p-1 border border-white transition-colors"
          aria-label="Close newsletter banner"
        >
          <X className="newsletter-close-btn" />
        </button>
      </div>
    </div>
  );
}
