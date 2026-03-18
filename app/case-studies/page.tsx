"use client";

import { Layout } from "@/components";
import CaseStudyCard from "@/components/CaseStudyCard";

const caseStudies = [
  {
    type: "Tech & Innovation Hub",
    title: "Strategic technical partnership for mHub entrepreneurship programs",
    narrative:
      "Delivered digital payment adoption strategies for the FemBioBiz program and provided business modeling and market penetration strategies for early-stage tech companies under the AIESEC and Google for Startups (TechStars) collaborations.",
    location: "Malawi",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
  },
  {
    type: 'Engineering & Tech Services',
    title: 'Business re-engineering and capital raising for Sanwecka Tech Companions',
    narrative: 'Led a comprehensive business re-engineering process to introduce new profitable service lines and developed a strategic recapitalization framework that successfully secured $60,000 USD in debt financing from the Malawi Agricultural and Industrial Investment Corporation (MAIIC).',
    location: 'Malawi',
    image: 'https://res.cloudinary.com/dejkd5he6/image/upload/v1773711187/sanwecka_aelqus.png', 
  },
  {
    type: 'Industrial Holding Company',
    title: 'Unlocking $40M+ in project financing for Chakanda Industrial Holdings Limited',
    narrative: 'Over a four-year partnership, developed world-class investment proposals and strategic frameworks for major industrial projects, successfully securing over US$40 million in financing from regional SADC financial institutions and global investor networks.',
    location: 'SADC Region',
    image: 'https://res.cloudinary.com/dejkd5he6/image/upload/v1773711187/industrial_eb1gy2.png',
  },
];

export default function CaseStudiesPage() {
  return (
    <Layout showNewsletter={true}>
      <section className="max-w-7xl mx-auto font-besley hero-container px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto py-16">
          <div className="mb-8">
            <span className="inline-block px-5 py-1.5 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg bg-transparent hover:bg-gray-100 transition-colors cursor-default">
              Case Studies
            </span>
          </div>
          <h1 className="hero-main-heading text-gray-900 mb-8">
            Success Stories from <br />
            African Innovators
          </h1>

          <p className="service-description text-gray-800 max-w-3xl leading-relaxed">
            See how we&apos;ve helped start-ups, SMEs, and NGOs achieve
            remarkable <br />
            growth
          </p>

          <h2
            className="section-heading-besley mb-12 mt-20"
            style={{ textAlign: "left" }}
          >
            Featured Case Studies
          </h2>

          <div className="w-full space-y-8">
            {caseStudies.map((study, index) => (
              <CaseStudyCard
                key={index}
                type={study.type}
                title={study.title}
                narrative={study.narrative}
                location={study.location}
                image={study.image}
              />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
