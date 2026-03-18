import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function FeaturedSolutions() {
  return (
    <section className="max-w-7xl mx-auto px-6 hero-container">
      <h2 className="section-heading-besley mb-12 pt-12 text-center md:text-left">
        Featured Solutions
      </h2>

      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 mx-auto relative"
        style={{
          maxWidth: '825px', // Changed width to maxWidth for responsiveness
          width: '100%',
          minHeight: '500px', // Changed height to minHeight so it can grow on mobile
          borderRadius: '16px',
          border: '0.8px dashed rgba(88, 106, 113, 0.3)',
          background: '#FFFFFF',
          opacity: 1
        }}
      >
        {/* Biz Wizard */}
        <div className="flex flex-col bg-white rounded-2xl overflow-hidden">
          <div className="h-64 md:h-88 bg-gray-100 rounded-t-2xl overflow-hidden relative">
            <Image
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80"
              alt="Business analytics and data visualization"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6 md:p-8 flex flex-col flex-1 space-y-5">
            <h3 className="feature-card-title text-xl font-semibold">
              Meet Biz Wizard
            </h3>
            <p className="feature-card-description text-gray-600">
              Your smart business companion for growth. Build business plans,
              run financial projections, optimize pricing, and track cashflow—all
              in one platform.
            </p>
            <a
              href="#"
              className="inline-flex items-center rounded-md text-sm font-medium text-gray-800 hover:bg-white transition"
              style={{
                width: '180px',
                height: '33px',
                borderRadius: '6px',
                padding: '8px 14px',
                gap: '10px',
                border: '0.8px solid rgba(88, 106, 113, 0.73)',
                boxShadow: '0px 2px 3px -2px rgba(0, 0, 0, 0.05), 0px 2px 3px 0px rgba(0, 0, 0, 0.07)',
              }}
            >
              Explore Platform
              <ArrowRight className="w-3 h-3 ml-2" style={{ width: '12px', height: '12px' }} />
            </a>
          </div>
        </div>

        {/* Vertical Divider - Hidden on mobile (hidden md:block) */}
        <div
          className="hidden md:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          style={{
            width: '0px',
            height: '90%', // Use percentage so it doesn't overflow
            opacity: 1,
            border: '0.8px dashed rgba(88, 106, 113, 0.3)'
          }}
        />

        {/* Strategic Consulting */}
        <div className="flex flex-col bg-white rounded-2xl overflow-hidden">
          <div className="h-64 md:h-88 bg-gray-100 rounded-t-2xl overflow-hidden relative">
            <Image
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&auto=format&fit=crop&q=80"
              alt="Strategic consulting and business planning"
              fill
              className="object-cover"
            />
          </div>
          <div className="p-6 md:p-8 flex flex-col flex-1 space-y-5">
            <h3 className="feature-card-title text-xl font-semibold">
              Strategic Consulting
            </h3>
            <p className="feature-card-description text-gray-600">
              From investor-ready business plans to human-centered program
              design, we provide hands-on support tailored to your journey.
            </p>
            <a
              href="#"
              className="inline-flex items-center rounded-md text-sm font-medium text-gray-800 hover:bg-white transition"
              style={{
                width: '180px',
                height: '33px',
                borderRadius: '6px',
                padding: '8px 14px',
                gap: '10px',
                border: '0.8px solid rgba(88, 106, 113, 0.73)',
                boxShadow: '0px 2px 3px -2px rgba(0, 0, 0, 0.05), 0px 2px 3px 0px rgba(0, 0, 0, 0.07)',
              }}
            >
              View Services
              <ArrowRight className="w-3 h-3 ml-2" style={{ width: '12px', height: '12px' }} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}