"use client";

import React from 'react';
import { 
  Layout, 
  HeroSection, 
  ContentSection, 
  TrustSection, 
  StatsGrid, 
  WhyChooseSection,
  Divider,
  BuiltForInnovators,
  PricingSection,
  FeaturedSolutions,
  Testimonials,
  CallToAction
} from '@/components';

export default function CapitalistJohnsHero() {
  return (
    <Layout>
      <HeroSection />

      <Divider className="-mt-6 md:-mt-10" />

      <ContentSection />

      <Divider className="mt-2" />

      {/* Trust Section */}
      <div className="content-section-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <TrustSection />
        <StatsGrid />
        <WhyChooseSection />
      </div>

      <Divider className="-mt-4" />

      <BuiltForInnovators />

      <PricingSection />

      <FeaturedSolutions />      
      
      <Testimonials />

      <CallToAction />
      
    </Layout>
  );
}