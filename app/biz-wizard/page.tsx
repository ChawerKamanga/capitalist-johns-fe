"use client";

import React from "react";
import { Divider, Layout, BizWizardCard } from "@/components";

const PLATFORM_MODULES = [
  {
    title: "Business Plan Builder",
    description:
      "AI-guided creation with industry templates. AI-powered content suggestions. Collaboration features.",
  },
  {
    title: "Financial Model Builder",
    description:
      "Automated P&L, cashflow, balance sheet generation (multi-year projection). Breakdown models & visual dashboards.",
  },
  {
    title: "Pricing Calculator",
    description:
      "Full cost analysis per unit. Advanced margin strategies. Competitor comparison & what-if scenarios.",
  },
  {
    title: "Cashflow Tracker",
    description:
      "Daily transaction management. Automated expense tracking. Smart alerts & cashflow health metrics.",
  },
];

const PRICING_TIERS = [
  {
    name: "Basic",
    tagline: "Perfect for individual entrepreneurs",
    price: "MK10,000",
    period: "per month",
    features: [
      "Access to WhatsApp Bot",
      "Cashflow tracker",
      "Web-based price calculator",
      "Static business plan builder",
      "Single user access",
      "Extra users at MK5,000 per user"
    ],
    color: "bg-white border border-gray-200",
    buttonStyle: "bg-gray-800 hover:bg-gray-700",
  },
  {
    name: "Premium",
    tagline: "Best for growing businesses",
    price: "MK35,000",
    period: "per month",
    features: [
      "Access to WhatsApp Bot",
      "Web Inventory module (Stock Wizard)",
      "All Basic plan features",
      "Cashflow tracker",
      "Web-based price calculator",
      "Static business plan builder",
      "Maximum 3 users included",
      "Extra users at MK5,000 per user"
    ],
    color: "bg-pink-50",
    buttonStyle: "bg-gray-800 hover:bg-gray-700",
  },
  {
    name: "Enterprise",
    tagline: "Complete business solution",
    price: "MK50,000",
    period: "per month",
    features: [
      "Access to all modules",
      "All platforms (web or WhatsApp)",
      "WhatsApp Bot",
      "Web Inventory module (Stock Wizard)",
      "Cashflow tracker",
      "Web-based price calculator",
      "Static business plan builder",
      "Maximum 5 users included"
    ],
    color: "bg-green-50",
    buttonStyle: "bg-green-700 hover:bg-green-600",
  },
];

export default function BizWizard() {
  return (
    <Layout showNewsletter={true}>
      <main className="max-w-7xl mx-auto font-besley hero-container">
        <section className="w-full bg-[#F9FAFB] min-h-screen px-6 py-16 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto">
            {/* --- Header Section --- */}
            <div className="mb-16">
              <div className="mb-8">
                <span className="inline-block px-5 py-1.5 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg bg-transparent hover:bg-gray-100 transition-colors cursor-default">
                  Biz Wizard
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="hero-main-heading text-gray-900 mb-8">
                Meet Biz-Wizard
              </h1>

              {/* Subheading */}
              <p className="service-description text-gray-800 max-w-3xl leading-relaxed">
                Your Smart Business Companion for Growth
              </p>
            </div>

            <div className="bg-gray-200 h-96 max-w-4xl mx-auto rounded-lg shadow-xl flex items-center justify-center">
              <p className="text-3xl text-gray-700 font-serif italic">
                product shot
              </p>
            </div>

            <section className="container mx-auto px-4 py-20">
              <h2 className="section-heading-besley mb-12">
                Platform Modules
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
                {/* Left Column: Modules List */}
                <div className="space-y-6">
                  {PLATFORM_MODULES.map((module, index) => (
                    <div key={index} className="p-2">
                      <h3 className="card-title-dm text-[#0B1C2E] mb-2">
                        {module.title}
                      </h3>
                      <p className="body-text-dm text-gray-700">
                        {module.description}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Right Column: Placeholder */}
                <div className="bg-white p-6 border border-gray-200 rounded-lg shadow-md min-h-[300px]">
                  {/* Placeholder for module visualization or further detail */}
                </div>
              </div>
            </section>
          </div>
        </section>
        <Divider />
        {/* Pricing Tiers Section */}
        <section className="container mx-auto px-4 py-20">
          <h2 className="section-heading-besley mb-12">
            Pricing Tiers
          </h2>

          <div className="flex flex-col md:flex-row justify-center items-stretch gap-8 max-w-6xl mx-auto">
            {PRICING_TIERS.map((tier, index) => (
              <BizWizardCard key={index} tier={tier} />
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
