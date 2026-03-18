import React from 'react';
import { ArrowRight, Users, BarChart2, Lightbulb } from "lucide-react";

export const BuiltForInnovators = () => {
  return (
    <section className="">
      <div className="max-w-7xl mx-auto px-6 hero-container">
        <h2 className="section-heading-besley mb-12 pt-12">
          Built for Africa&apos;s Innovators
        </h2>

        <div className="innovator-grid-container grid grid-cols-1 md:grid-cols-3">

          {/* Pre-Revenue Startups */}
          <div className="innovator-card p-8 flex flex-col">
            <img src="https://res.cloudinary.com/dejkd5he6/image/upload/v1762415143/Lightbulb_g3ztzt.svg" alt="Lightbulb" className="w-8 h-8 text-gray-600 mb-4" />
            <h3 className="innovator-card-title mb-3">
              Pre-Revenue Startups
            </h3>
            <p className="innovator-card-description text-gray-600 mb-6 flex-grow">
              Turn your idea into a fundable venture with investor-ready
              business plans, MVP strategies, and capital-raising support.
            </p>
            <a
              href="#"
              className="innovator-card-link inline-flex items-center hover:underline"
            >
              Learn more <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* Growth-Stage SMEs */}
          <div className="innovator-card p-8 flex flex-col">
            <img src="https://res.cloudinary.com/dejkd5he6/image/upload/v1762415142/ChartLineUp_pqmnwj.svg" alt="Chart Line Up" className="w-8 h-8 text-gray-600 mb-4" />
            <h3 className="innovator-card-title mb-3">
              Growth-Stage SMEs
            </h3>
            <p className="innovator-card-description text-gray-600 mb-6 flex-grow">
              Strengthen operations, improve margins, and prepare for scale with
              growth blueprints and revenue optimization strategies.
            </p>
            <a
              href="#"
              className="innovator-card-link inline-flex items-center hover:underline"
            >
              Learn more <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* NGOs & Social Enterprises */}
          <div className="innovator-card p-8 flex flex-col">
            <img src="https://res.cloudinary.com/dejkd5he6/image/upload/v1762415142/UsersFour_sejxrr.svg" alt="Users Four" className="w-8 h-8 text-gray-600 mb-4" />
            <h3 className="innovator-card-title mb-3">
              NGOs &amp; Social Enterprises
            </h3>
            <p className="innovator-card-description text-gray-600 mb-6 flex-grow">
              Co-design impactful programs with participatory approaches, Theory
              of Change frameworks, and sustainability-focused business models.
            </p>
            <a
              href="#"
              className="innovator-card-link inline-flex items-center hover:underline"
            >
              Learn more <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
