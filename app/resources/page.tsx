"use client";

import {
  ArticleCard,
  FeaturedArticleCard,
  PathwayCard,
  ToolCard,
  Layout,
} from "@/components";

const tools = [
  {
    title: "A Digital Media Business Plan",
    description:
      "Comprehensive business plan template specifically designed for digital media ventures and content businesses.",
    downloadUrl:
      "https://drive.google.com/file/d/1rjvaS5zQaOYeqlEqM0THyhxrmWl1pv99/view?usp=sharing",
    thumbnail:
      "https://res.cloudinary.com/dejkd5he6/image/upload/v1773655931/Gemini_Generated_Image_he1wxshe1wxshe1w_1_kq6gpd.png",
  },
  {
    title: "A Solar Technology Business Plan",
    description:
      "Complete business plan template for solar technology companies and renewable energy startups.",
    downloadUrl:
      "https://drive.google.com/file/d/1r3yjdPTFfOV9wRQEEFDxNOXAsM2AWssc/view?usp=sharing",
    thumbnail:
      "https://res.cloudinary.com/dejkd5he6/image/upload/v1773655932/Gemini_Generated_Image_velo52velo52velo_1_mvylc7.png",
  },
  {
    title: "An International Private School Business Plan",
    description:
      "Detailed business plan template for international private school and educational institution startups.",
    downloadUrl:
      "https://drive.google.com/file/d/1a9qzZWcoddpXzk8xUjJR5zO3ZqsHq95k/view?usp=sharing",
    thumbnail:
      "https://res.cloudinary.com/dejkd5he6/image/upload/v1773655932/Gemini_Generated_Image_5n8dnu5n8dnu5n8d_1_ocnv6f.png",
  },
];

const pathways = [
  {
    title: "First-Time Founders",
    description:
      "We guide you from initial idea validation through business planning to full funding readiness and investor pitches.",
  },
  {
    title: "Growing SMEs",
    description:
      "We help you achieve operational efficiency, build scaling strategies, and master financial management for sustainable growth.",
  },
  {
    title: "NGO Leaders",
    description:
      "We co-design powerful programs, establish impact measurement, and create sustainability plans for lasting community transformation.",
  },
];

const featuredArticle = {
  title: "How to Validate Your Business Idea in African Markets",
  description: "Comprehensive business plan, financial model, pitch deck",
  date: "22 Nov, 2025",
};

const smallArticles = [
  {
    title: "How to Validate Your Business Idea in African Markets",
    description: "Comprehensive business plan, financial model, pitch deck",
    date: "22 Nov, 2025",
  },
  {
    title: "The Complete Guide to Raising Capital in Sub-Saharan Africa",
    description: "Comprehensive business plan, financial model, pitch deck",
    date: "22 Nov, 2025",
  },
  {
    title: "Human-Centered Design for Social Impact",
    description: "Comprehensive business plan, financial model, pitch deck",
    date: "22 Nov, 2025",
  },
];

// Repeat the articles to fill the 3x3 grid
const allSmallArticles = [...smallArticles, ...smallArticles, ...smallArticles];

export default function ResourcesPage() {
  return (
    <Layout showNewsletter={true}>
      <main className="max-w-7xl mx-auto font-besley hero-container">
        {/* Fixed the double section nesting here */}
        <section className="w-full bg-[#F9FAFB] min-h-screen px-6 py-16 md:px-12 lg:px-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8">
              <span className="inline-block cursor-default rounded-lg border border-gray-300 bg-transparent px-5 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100">
                Resources
              </span>
            </div>

            <h1 className="hero-main-heading text-4xl md:text-6xl mb-8 text-gray-900">
              Tools & Insights for <br />
              African Businesses
            </h1>

            <p className="service-description max-w-3xl leading-relaxed text-gray-800">
              Practical resources to help you design, fund, and scale your
              venture.
            </p>

            <div className="mt-20">
              <h2 className="section-heading-besley mb-12 text-left">
                Free Downloads
              </h2>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {tools.map((tool, index) => (
                  <ToolCard
                    key={index}
                    title={tool.title}
                    description={tool.description}
                    downloadUrl={tool.downloadUrl}
                    thumbnail={tool.thumbnail}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="hero-container mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="section-heading-besley mb-12 text-left">
              Blog & Articles
            </h2>

            <FeaturedArticleCard
              title={featuredArticle.title}
              description={featuredArticle.description}
              date={featuredArticle.date}
            />

            <div className="grid grid-cols-1 border-t border-l border-gray-100 md:grid-cols-2 lg:grid-cols-3">
              {allSmallArticles.map((article, index) => (
                <ArticleCard
                  key={index}
                  title={article.title}
                  description={article.description}
                  date={article.date}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
