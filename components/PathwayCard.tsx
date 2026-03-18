// components/PathwayCard.tsx

interface PathwayCardProps {
  title: string;
  description: string;
}

const PathwayCard = ({ title, description }: PathwayCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
      
      {/* Top Header Placeholder (The gray block) */}
      <div className="w-full h-48 bg-gray-600" />

      {/* Content Section */}
      <div className="p-6 flex flex-col grow">
        
        {/* Main Title */}
        <h3 className="tool-card-title mb-3">
          {title}
        </h3>
        
        {/* Description */}
        <p className="tool-card-description mb-6 grow">
          {description}
        </p>
        
        {/* Action Link (Read Tutorial) - Always at the bottom */}
        <p className="tool-card-download text-gray-800 font-semibold mt-auto cursor-pointer hover:text-gray-900 transition duration-150">
          Read Tutorial
        </p>
      </div>
    </div>
  );
};

export default PathwayCard;
