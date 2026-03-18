interface BizWizardCardProps {
  tier: {
    name: string;
    tagline: string;
    price: string | null;
    period?: string;
    features: string[];
    color: string;
    buttonStyle: string;
  };
}

export default function BizWizardCard({ tier }: BizWizardCardProps) {
  return (
    <div className={`flex flex-col p-8 rounded-xl shadow-lg w-full max-w-sm transition-all duration-300 ${tier.color}`}>
      <h3 className="biz-wizard-card-title mb-2">{tier.name}</h3>
      <p className="biz-wizard-card-tagline mb-6">{tier.tagline}</p>
      
      {/* Price Display */}
      <div className="mb-8">
        {tier.price ? (
          <p className="biz-wizard-card-price">
            {tier.price}
            <span className="body-text-dm text-gray-700">{tier.period}</span>
          </p>
        ) : (
          <p className="body-text-dm text-gray-700">Free</p>
        )}
      </div>

      {/* Features List */}
      <ul className="space-y-3 grow mb-8">
        {tier.features.map((feature, index) => (
          <li key={index} className="biz-wizard-card-feature">
            {feature}
          </li>
        ))}
      </ul>

      {/* Button */}
      <button 
        className={`biz-wizard-card-button w-full py-3 rounded-xl text-white font-semibold transition-colors duration-200 ${tier.buttonStyle}`}
      >
        Get Started
      </button>
    </div>
  );
}
