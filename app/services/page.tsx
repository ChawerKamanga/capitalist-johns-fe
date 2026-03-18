"use client";

import { CallToAction, Layout } from "@/components";

// --- Data for the top "Services" section ---
const services = [
  {
    title: "Strategy & Growth Advisory",
    items: [
      "Corporate and business unit strategy",
      "Growth and expansion roadmaps",
      "Go-to-market and competitive strategy",
      "Scenario planning and risk analysis",
      "Competitive Positioning & Differentiation Strategy",
    ],
  },
  {
    title: "Capital Strategy & Investor Readiness",
    items: [
      "Capital Raising Strategy (Debt, Equity, Blended)",
      "Investor Readiness Diagnostics",
      "Bankable Business Plans & Financial Models",
      "Pitch Decks & Investment Memoranda",
      "Investor Matching & Engagement Support",
    ],
  },
  {
    title: "Enterprise & Innovation Valuation",
    items: [
      "Business and enterprise valuation",
      "Innovation & IP Valuation",
      "Equity structuring and & Dilution Modeling",
      "Business Unit / Product Line Valuation",
    ],
  },
  {
    title: "Market Intelligence & Validation",
    items: [
      "Market sizing and demand analysis",
      "Customer research and validation",
      "Feasibility and viability studies",
      "Market entry and expansion research",
      "Product-Market Fit Diagnostics",
    ],
  },
  {
    title: "Operating Model & Process Excellence",
    items: [
      "Business diagnostics and performance reviews",
      "Business process re-engineering",
      "Cost structure and efficiency optimization",
      "Operating model design",
      "KPI frameworks and performance dashboards",
    ],
  },
  {
    title: "Human-Centered Business Design & Digital Enablement",
    items: [
      "Human-Centered Business Design",
      "Customer Experience & Journey Optimization",
      "MVP Strategy & Validation",
      "Digital Transformation Roadmaps",
      "Innovation program design",
      "MSME-focused digital ecosystems",
    ],
  },
];

// --- Data for the bottom "Process" section ---
const processSteps = [
  {
    id: "01",
    title: "Initial discovery call (free)",
    desc: "Understanding your business needs and objectives",
  },
  {
    id: "02",
    title: "Scope of work + quotation",
    desc: "Detailed project scope and transparent pricing",
  },
  {
    id: "03",
    title: "Data collection (templates provided)",
    desc: "Structured data gathering with our proven templates",
  },
  {
    id: "04",
    title: "Draft development",
    desc: "Creating your comprehensive business strategy",
  },
  {
    id: "05",
    title: "Review meeting + revisions",
    desc: "Collaborative refinement and final adjustments",
  },
  {
    id: "06",
    title: "Final submission + optional follow-up support",
    desc: "Delivered solution with ongoing support options",
  },
];

export default function ServicesPage() {
  return (
    <Layout showNewsletter={true}>
      <main className="max-w-7xl mx-auto font-besley hero-container">
        <section className="max-w-6xl mx-auto py-16 px-4">
          <div className="mb-8">
            <span className="inline-block px-5 py-1.5 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg bg-transparent hover:bg-gray-100 transition-colors cursor-default">
              Our Services
            </span>
          </div>
          <h1 className="hero-main-heading text-gray-900 mb-8">
            Tailored Solutions for <br />
            Your Journey
          </h1>

          <p className="service-description text-gray-800 max-w-3xl leading-relaxed">
            Strategic advisory and hands-on support designed for the African
            context.
          </p>
        </section>
        <section className="max-w-6xl mx-auto py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-[#F2F2F2] rounded-2xl p-10 h-full flex flex-col justify-end min-h-[300px]"
              >
                <h3
                  className="mb-3 font-medium"
                  style={{
                    fontFamily: "Besley",
                    fontWeight: 400,
                    fontSize: "18px",
                    lineHeight: "1.1",
                    color: "#002131",
                  }}
                >
                  {service.title}
                </h3>
                <ul className="space-y-1">
                  {service.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-center text-left text-sm text-[#002131] font-normal"
                      style={{
                        fontFamily: "DM Sans",
                        fontSize: "15px",
                        lineHeight: "1.1",
                        letterSpacing: "0",
                      }}
                    >
                      {/* Custom square bullet point */}
                      <span className="inline-block w-1.5 h-1.5 bg-slate-300 mr-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* --- MIDDLE SECTION: Heading --- */}
        <section className="py-12 text-center">
          <h2 className="section-heading-besley">Our Process</h2>
        </section>

        {/* --- BOTTOM SECTION: Process Dark Grid --- */}
      </main>
      <section className="bg-[#002131] text-white py-20">
        <div className="container mx-auto px-4 max-w-8xl">
          {/* Grid Container with Borders */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-slate-700">
            {processSteps.map((step, index) => {
              // Logic to determine border classes based on grid position (2x2)
              const isLastRow = index >= 2;
              const isFirstCol = index % 2 === 0;

              return (
                <div
                  key={step.id}
                  className={`
                    p-10 flex flex-col justify-start relative
                    border-b border-slate-700
                    ${isFirstCol ? "md:border-r border-slate-700" : ""}
                    ${isLastRow ? "border-b-0" : ""}
                    /* Mobile: always border bottom except very last item */
                    max-md:border-r-0 max-md:border-b max-md:last:border-b-0
                  `}
                >
                  <div className="flex items-start gap-6">
                    <span
                      className="text-center text-white"
                      style={{
                        fontFamily: "Besley",
                        fontWeight: 400,
                        fontSize: "45px",
                        lineHeight: "1.1",
                        letterSpacing: "0",
                        color: "#E2E2E2",
                      }}
                    >
                      {step.id}
                    </span>
                    <div className="pt-2">
                      <h4
                        className="mb-1"
                        style={{
                          fontFamily: "DM Sans",
                          fontWeight: 500,
                          fontSize: "18px",
                          lineHeight: "1.1",
                          letterSpacing: "0",
                          color: "#E2E2E2",
                        }}
                      >
                        {step.title}
                      </h4>
                      <p
                        style={{
                          fontFamily: "DM Sans",
                          fontWeight: 500,
                          fontSize: "15px",
                          lineHeight: "1.1",
                          letterSpacing: "0",
                          textAlign: "center",
                          color: "#6A7B7F",
                        }}
                      >
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="max-w-7xl hero-container mx-auto py-20 px-4 md:px-8">
        <CallToAction />
      </section>
    </Layout>
  );
}
