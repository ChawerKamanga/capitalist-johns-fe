import React from 'react';
import Image from 'next/image';

export const WhyChooseSection = () => {
  return (
    <div className="mt-24">
      <h2 className="section-heading-besley mb-12">
        Why Choose Capitalist Johns?
      </h2>
      
      <div className="mx-auto why-choose-card">
        {/* Image */}
        <Image 
          src="https://res.cloudinary.com/dejkd5he6/image/upload/v1773711582/whyus_ojcjj8.png"
          alt="Capitalist Johns"
          className="why-choose-card-image"
          width={800}
          height={600}
        />
        
        {/* Bottom section with cards - overlaps image */}
        <div className="why-choose-bottom pb-16 pt-4 px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            
            {/* Human-Centered Design */}
            <div className="feature-card flex flex-col items-start space-y-3">
              <div className="text-primary-500">
                <Image src="https://res.cloudinary.com/dejkd5he6/image/upload/v1762413694/UserSwitch_ojpzzc.svg" alt="User Switch" width={32} height={32} className="w-8 h-8" />
              </div>
              <h3 className="feature-card-title">Human-Centered Design</h3>
              <p className="feature-card-description">
                Every strategy is grounded in deep customer insight. We validate your ideas with real users,
                ensuring your business solves actual problems people will pay for.
              </p>
            </div>

            {/* Investor-Ready Solutions */}
            <div className="feature-card flex flex-col items-start space-y-3">
              <div className="text-primary-500">
                <Image src="https://res.cloudinary.com/dejkd5he6/image/upload/v1762413694/Target_rkkl5h.svg" alt="Target" width={32} height={32} className="w-8 h-8" />
              </div>
              <h3 className="feature-card-title">Investor-Ready Solutions</h3>
              <p className="feature-card-description">
                We don&apos;t just write business plans—we build bankable strategies that attract funding.
                Our financial models, pitch decks, and capital-raising frameworks are designed to win.
              </p>
            </div>

            {/* Digital-First Tools */}
            <div className="feature-card flex flex-col items-start space-y-3">
              <div className="text-primary-500">
                <Image src="https://res.cloudinary.com/dejkd5he6/image/upload/v1762413694/CloudCheck_cbo258.svg" alt="Cloud Check" width={32} height={32} className="w-8 h-8" />
              </div>
              <h3 className="feature-card-title">Digital-First Tools</h3>
              <p className="feature-card-description">
                Access Biz Wizard, our flagship platform that guides you through business planning,
                financial modeling, pricing strategy, and cashflow management—all in one place.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
