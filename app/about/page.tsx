"use client";

import React from "react";
import { CallToAction, Divider, Layout } from "@/components";
import { Playfair_Display, Inter } from "next/font/google";

// Using Playfair for the elegant headings and Inter for clean body text
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

// 2. Data Structure for "Core Values"
const coreValues = [
  {
    title: "Human-Centeredness",
    desc: "We place people and communities at the heart of every solution.",
    image:
      "https://res.cloudinary.com/dejkd5he6/image/upload/v1772450711/human-centered-high-res_nh1yds.png",
  },
  {
    title: "Integrity",
    desc: "Honest, transparent, and ethical practices.",
    image:
      "https://res.cloudinary.com/dejkd5he6/image/upload/v1772450983/integrity_wrfe12.png",
  },
  {
    title: "Innovation",
    desc: "Embrace creativity and technology for bold solutions.",
    image:
      "https://res.cloudinary.com/dejkd5he6/image/upload/v1772450983/innovation_wn1vub.png",
  },
  {
    title: "Excellence",
    desc: "Deliver work that meets global standards.",
    image:
      "https://res.cloudinary.com/dejkd5he6/image/upload/v1772450983/excellence_r52b0a.png",
  },
  {
    title: "Collaboration",
    desc: "Co-create with clients and stakeholders.",
    image:
      "https://res.cloudinary.com/dejkd5he6/image/upload/v1772450984/collaboration_qilvj7.png",
  },
  {
    title: "Impact-Orientation",
    desc: "Measure success in improved livelihoods.",
    image:
      "https://res.cloudinary.com/dejkd5he6/image/upload/v1772450984/impact_qb70so.png",
  },
];

// 3. Data Structure for "Our Impact"
const impactStats = [
  { label: "61+ Startups & SMEs Supported" },
  { label: "$2.8 M+ Capital Raised by Clients" },
  { label: "6+ Industries Served" },
  { label: "8+ Countries Across Sub-Saharan Africa" },
];

export default function AboutPage() {
  return (
    <Layout showNewsletter={true}>
      {/* About Page Content */}
      <main className="max-w-7xl mx-auto font-besley hero-container">
        <section className="w-full bg-[#F9FAFB] min-h-screen px-6 py-16 md:px-12 lg:px-20">
          <div className="max-w-7xl mx-auto">
            {/* --- Header Section --- */}
            <div className="mb-16">
              <div className="mb-8">
                <span className="inline-block cursor-default rounded-lg border border-gray-300 bg-transparent px-5 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100">
                  About
                </span>
              </div>

              <h1 className="hero-main-heading mb-8 text-gray-900">
                Bridging Ideas & <br />
                Investment
              </h1>

              <p className="service-description max-w-3xl font-dm-sans leading-relaxed text-gray-600">
                Empowering Africa&apos;s entrepreneurs and changemakers to build
                structured, scalable, and sustainable enterprises
              </p>
            </div>

            {/* --- Team Images Grid --- */}
            <div className="mb-24 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="relative mb-4 aspect-3/4 overflow-hidden rounded-sm">
                  <img
                    src="https://res.cloudinary.com/dejkd5he6/image/upload/v1772449402/bright_qsuomz.jpg"
                    alt="Bright Chidzumeni"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mb-1 font-medium text-gray-900">
                  Bright Chidzumeni
                </h3>
                <p className="font-dm-sans text-sm text-gray-600">
                  Innovation and Entrepreneurship Strategist
                </p>
              </div>

              <div className="text-center">
                <div className="relative mb-4 aspect-3/4 overflow-hidden rounded-sm">
                  <img
                    src="https://res.cloudinary.com/dejkd5he6/image/upload/v1772449402/emmanuel_p7do9v.jpg"
                    alt="Emmanuel Likoto"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mb-1 font-besley font-medium text-gray-900">
                  Emmanuel Likoto
                </h3>
                <p className="font-dm-sans text-sm text-gray-600">
                  Business Management Specialist
                </p>
              </div>

              <div className="text-center">
                <div className="relative mb-4 aspect-3/4 overflow-hidden rounded-sm">
                  <img
                    src="https://res.cloudinary.com/dejkd5he6/image/upload/v1772449402/edward_h3lnqu.jpg"
                    alt="Edward Gunda"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mb-1 font-medium text-gray-900">Edward Gunda</h3>
                <p className="font-dm-sans text-sm text-gray-600">
                  Professional Accountant
                </p>
              </div>

              <div className="text-center">
                <div className="relative mb-4 aspect-3/4 overflow-hidden rounded-sm">
                  <img
                    src="https://res.cloudinary.com/dejkd5he6/image/upload/v1772449402/pempho_eermfy.jpg"
                    alt="Pemphero Keffa"
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="mb-1 font-besley font-medium text-gray-900">
                  Pemphero Keffa
                </h3>
                <p className="font-dm-sans text-sm text-gray-600">Economist</p>
              </div>
            </div>

            {/* --- "Who We Are" Section --- */}
            <div>
              <h2 className="section-heading-besley mb-12">Who We are</h2>
              <div className="grid grid-cols-1 gap-10 text-base leading-relaxed text-gray-800 md:text-lg lg:grid-cols-2">
                <div>
                  <p className="body-text-dm">
                    Capitalist Johns Limited was founded in 2020 with a clear
                    mission: to empower Africa&apos;s entrepreneurs and
                    changemakers to build structured, scalable, and sustainable
                    enterprises.
                  </p>
                </div>
                <div>
                  <p className="body-text-dm">
                    Formally incorporated in 2025, we&apos;ve worked with
                    startups across sectors—from agribusiness to fintech—helping
                    them secure funding and achieve product-market fit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <br />
        <br />
        <br />
        <Divider className="-mt-6 md:-mt-10" />
        <section className="w-full px-6 py-20 md:px-12 lg:px-20">
          <div className="mx-auto mb-20 max-w-6xl text-center">
            <h2 className="section-heading-besley mb-12">Vision & Mission</h2>
            <div className="space-y-24 text-left">
              {/* Vision */}
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                <div className="max-w-lg">
                  <h3 className="section-heading-besley mb-12">Vision</h3>
                  <p className="body-text-dm text-gray-800">
                    To be Africa&apos;s leading partner in building ventures and
                    interventions that are financially sustainable,
                    human-centered, and globally competitive.
                  </p>
                </div>
                <div className="flex justify-center lg:justify-end">
                  <div className="flex aspect-4/3 h-[300px] w-full max-w-[400px] items-center justify-center rounded-4xl border border-gray-100 p-4 shadow-sm">
                    <img
                      src="https://res.cloudinary.com/dejkd5he6/image/upload/c_crop,ar_1:1/v1772611172/vision_img-removebg-preview_z3eaqy.png"
                      alt="Vision"
                      className="h-[60%] w-[60%] rounded-full object-contain"
                    />
                  </div>
                </div>
              </div>

              {/* Mission */}
              <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
                <div className="flex justify-center lg:justify-start">
                  <div className="flex aspect-4/3 h-[300px] w-full max-w-[400px] items-center justify-center rounded-4xl border border-gray-100 p-4 shadow-sm">
                    <img
                      src="https://res.cloudinary.com/dejkd5he6/image/upload/v1772611780/mission-removebg-preview_yivnxn.png"
                      alt="Mission"
                      className="h-[60%] w-[60%] rounded-full object-contain"
                    />
                  </div>
                </div>
                <div className="order-first max-w-lg lg:order-last">
                  <h3 className="section-heading-besley mb-12">Mission</h3>
                  <p className="body-text-dm text-gray-800">
                    Our mission is to empower entrepreneurs, SMEs, and
                    mission-driven organizations to design, fund, and scale
                    solutions that transform communities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="mx-auto max-w-6xl px-4 py-20 md:px-8">
          <h2 className="section-heading-besley mb-12">Core Values</h2>
          <div className="mx-4 overflow-hidden rounded-xl border border-gray-200 bg-white">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {coreValues.map((value, index) => (
                <div
                  key={index}
                  className={`group flex flex-col border-gray-100 p-10 ${index % 3 !== 2 ? "lg:border-r" : ""} ${index % 2 !== 1 ? "md:border-r lg:md:border-none" : "md:border-none lg:border-r"} ${index < 3 ? "lg:border-b" : ""} ${index < 4 ? "md:border-b lg:md:border-none" : ""} border-b md:border-b-0 lg:border-b-0 ${index < coreValues.length - (coreValues.length % 3 || 3) ? "lg:border-b" : ""} ${index < coreValues.length - (coreValues.length % 2 || 2) ? "md:border-b" : ""} `}
                >
                  {/* Image Container */}
                  <div className="mb-8 flex aspect-square w-full items-center justify-center">
                    <img
                      src={value.image}
                      alt={value.title}
                      className="max-h-[80%] max-w-[80%] object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  {/* Text Content */}
                  <div className="mt-auto">
                    <h3 className="mb-3 font-besley text-xl font-bold text-[#0B1C2E]">
                      {value.title}
                    </h3>
                    <p className="font-dm-sans text-sm leading-relaxed text-gray-600 md:text-base">
                      {value.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Impact Section */}
        <section className="mx-auto max-w-6xl px-4 pb-20 text-center md:px-8">
          <h2 className="mb-12 font-serif text-4xl text-[#0B1C2E] md:text-5xl">
            Our Impact
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {impactStats.map((stat, index) => {
              let backgroundImage = 'url(https://res.cloudinary.com/dejkd5he6/image/upload/v1773648008/connectedbg_1_zwohzd.png)';
              
              // Set specific background images for certain stats
              if (stat.label.includes('$2.8 M+')) {
                backgroundImage = 'url(https://res.cloudinary.com/dejkd5he6/image/upload/v1773648517/currency_rwmv3g.png)';
              } else if (stat.label.includes('6+ Industries')) {
                backgroundImage = 'url(https://res.cloudinary.com/dejkd5he6/image/upload/v1773648517/industry_zyuefz.png)';
              } else if (stat.label.includes('8+ Countries')) {
                backgroundImage = 'url(https://res.cloudinary.com/dejkd5he6/image/upload/v1773648517/africa_xe7gik.png)';
              }
              
              return (
                <div
                  key={index}
                  className="flex aspect-square items-center justify-center bg-[#2C2C2C] p-8 transition-transform duration-300 hover:scale-[1.01] md:aspect-[4/3]"
                  style={{
                    backgroundImage: backgroundImage,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat'
                  }}
                >
                  <span className="max-w-[200px] text-xl leading-snug font-semibold text-white md:text-2xl">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        <CallToAction />
      </main>
    </Layout>
  );
}
