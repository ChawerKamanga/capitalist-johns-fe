import React from 'react';
import NewsletterBanner from './NewsletterBanner';
import Navigation from './Navigation';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
  showNewsletter?: boolean;
}

export default function Layout({ children, showNewsletter = true }: LayoutProps) {
  return (
    <div className="min-h-screen bg-bg-base">
      {showNewsletter && <NewsletterBanner />}
      <Navigation />
      {children}
      <Footer />
    </div>
  );
}
