"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Layout } from "@/components";
import ContactForm from "@/components/ContactForm";

// --- Types ---
type FAQItem = {
  question: string;
  answer?: string;
};

type FAQCategory = {
  title: string;
  items: FAQItem[];
};

// --- Data ---
const faqData: FAQCategory[] = [
  {
    title: "General",
    items: [
      {
        question: "Who are your typical clients?",
        answer:
          "Our typical clients are startups (both pre-revenue and post-revenue), Small and Medium-sized Enterprises (SMEs), and mission-driven organizations like NGOs and social enterprises across Sub-Saharan Africa.",
      },
      { question: "What countries do you serve?" },
      { question: "What makes you different from other consultants?" },
    ],
  },
  {
    title: "Services & Pricing",
    items: [
      { question: "How long does business plan development take?" },
      { question: "What's included in each package?" },
      { question: "Do you offer discounts for early-stage startups?" },
    ],
  },
  {
    title: "Biz Wizard Platform",
    items: [
      { question: "When will Biz Wizard launch?" },
      { question: "Is there a free version?" },
      { question: "How is it different from consulting services?" },
    ],
  },
  {
    title: "Process & Timeline",
    items: [
      { question: "What does the consultation process look like?" },
      { question: "How much of my time is required?" },
      { question: "Can you help with implementation after planning?" },
    ],
  },
];

// --- Components ---

const FAQItemComponent = ({
  item,
  isOpen,
  toggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  toggle: () => void;
}) => {
  return (
    <div className="border-b border-transparent last:border-0 py-3">
      <button
        onClick={toggle}
        className="flex w-full items-start justify-between text-left group"
      >
        <span className="faq-question pr-4">
          {item.question}
        </span>
        <span className="text-gray-400 mt-1 shrink-0">
          {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100 mt-2" : "max-h-0 opacity-0"
        }`}
      >
        <p className="faq-answer">
          {item.answer}
        </p>
      </div>
    </div>
  );
};

export default function FaqPage() {
  const [openItem, setOpenItem] = useState<string | null>("0-0");

  const handleToggle = (key: string) => {
    setOpenItem(openItem === key ? null : key);
  };
  return (
    <Layout showNewsletter={true}>
      <section className="max-w-7xl mx-auto font-besley hero-container px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto py-16">
          <div className="mb-8">
            <span className="inline-block px-5 py-1.5 text-sm font-medium text-gray-600 border border-gray-300 rounded-lg bg-transparent hover:bg-gray-100 transition-colors cursor-default">
              FAQ
            </span>
          </div>

         
          <h1 className="hero-main-heading text-gray-900 mb-8">
            Frequently Asked <br />Questions
          </h1>

         
         <p className="service-description text-gray-800 max-w-3xl leading-relaxed">
            Everything you need to know about working with <br />Capitalist Johns
          </p>

        </div>

        {/* FAQ Content Grid */}
        <div className="max-w-6xl mx-auto pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            {/* Left Column: FAQ Content */}
            <div className="lg:col-span-7 space-y-10">
              {faqData.map((category, catIndex) => (
                <div key={catIndex}>
                  <h2 className="faq-category-title mb-5">
                    {category.title}
                  </h2>
                  <div className="space-y-1">
                    {category.items.map((item, itemIndex) => {
                      const uniqueKey = `${catIndex}-${itemIndex}`;
                      return (
                        <FAQItemComponent
                          key={uniqueKey}
                          item={item}
                          isOpen={openItem === uniqueKey}
                          toggle={() => handleToggle(uniqueKey)}
                        />
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Right Column: Form */}
            <div className="lg:col-span-5">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
