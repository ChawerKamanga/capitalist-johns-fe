import { FC } from "react";

const packages = [
  {
    title: "Startup Tier",
    subtitle: "For pre-revenue and early post-revenue ventures building foundations.",
    price: "Startup",
    features: [
      "Clarifying the business model",
      "Lean business plans",
      "Starter financial models (3-year)",
      "Investor ready pitch decks",
      "Capital readiness diagnostics",
      "Operating model design",
      "Go-to-market strategy",
      "Market research & demand validation",
    ],
    popular: false,
  },
  {
    title: "Growth SME Tier",
    subtitle: "For established businesses scaling operations, revenue, and impact.",
    price: "Growth",
    features: [
      "Business Process Re-engineering",
      "Strategy & growth advisory",
      "Comprehensive business plans",
      "Detailed financial models (5-year)",
      "Capital raising (debt, equity, blended)",
      "Growth & expansion roadmaps",
      "Business valuation",
      "Performance dashboards",
    ],
    popular: true,
  },
  {
    title: "Corporate & Institutional Tier",
    subtitle: "For corporates, NGOs, and donors managing complexity at scale.",
    price: "Institutional",
    features: [
      "Institutional strategy",
      "Market systems development",
      "Large-scale innovation",
      "Portfolio & program performance",
      "Program & intervention design",
      "Monitoring & evaluation frameworks",
      "Large-scale digital enablement",
      "Sector studies & feasibility",
    ],
    popular: false,
  },
  {
    title: "Custom Tier",
    subtitle: "Build-Your-Own Engagement for tailored business needs.",
    price: "Custom",
    features: [
      "Select one or more service lines",
      "Tailored engagement scope",
      "Request a custom quote",
      "Direct partner consultation",
      "Flexible delivery timelines",
    ],
    popular: false,
  },
];

const PricingSection: FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h2 className="section-heading-besley mb-12" style={{ color: '#002131' }}>
        Choose Your Package
      </h2>

      <div className="pricing-outer-container border border-gray-200 rounded-xl overflow-hidden bg-white">
        <div className="p-8 border-b border-gray-200">
          <h3 className="pricing-header-title font-besley text-2xl font-bold" style={{ color: '#002131' }}>
            Tiered Offerings
          </h3>
          <p className="innovator-card-description text-gray-600">
            Choose a business development package that suits your stage of growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {packages.map((pkg, i) => (
            <div
              key={i}
              className={`flex flex-col p-8 border-gray-200
                ${i % 2 === 0 ? 'md:border-r' : ''}
                ${i < 2 ? 'border-b' : ''}
                ${i === 2 ? 'border-b md:border-b-0' : ''}`}
            >
              {/* Top Content */}
              <div className="flex-grow">
                <div className="mb-6">
                  <span className={pkg.popular ? 'pricing-badge pricing-badge-popular font-basley text-gray-600 inline-flex items-center' : 'pricing-badge pricing-badge-regular inline-flex items-center'}>
                    {pkg.price}
                    {pkg.popular && (
                      <span className="ml-2 bg-blue-100 text-blue-700 text-[10px] px-2 py-0.5 rounded-full uppercase font-bold">
                        Popular
                      </span>
                    )}
                  </span>
                </div>

                <h4 className="text-xl font-bold mb-2 font-besley" style={{ color: '#002131' }}>
                  {pkg.title}
                </h4>
                <p className="text-sm text-gray-500 italic mb-6">
                  {pkg.subtitle}
                </p>

                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-sm text-gray-700 font-dm-sans">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-600 mt-1.5 mr-3 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom Button */}
              <div className="mt-auto">
                <button className="w-full group cursor-pointer flex justify-between items-center px-5 py-2 border border-gray-300 rounded-lg hover:bg-black hover:text-white transition-all duration-200" style={{ color: '#002131' }}>
                  <span className="font-medium font-dm-sans group-hover:text-white">
                    {pkg.price === "Custom" ? "Get a Quote" : "Start now"}
                  </span>
                  <span className="transform group-hover:translate-x-1 transition-transform group-hover:text-white">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
