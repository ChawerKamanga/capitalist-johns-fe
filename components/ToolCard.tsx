// components/ToolCard.tsx

interface ToolCardProps {
  title: string;
  description: string;
  downloadUrl?: string;
  thumbnail?: string;
}

const ToolCard = ({ title, description, downloadUrl, thumbnail }: ToolCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full">
      
      {/* Thumbnail Image */}
      {thumbnail ? (
        <div className="w-full h-48 overflow-hidden">
          <img 
            src={thumbnail} 
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      ) : (
        <div className="w-full h-48 bg-gray-600" />
      )}

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        
        {/* Main Title */}
        <h3 className="tool-card-title mb-3">
          {title}
        </h3>
        
        {/* Description */}
        <p className="tool-card-description mb-6 flex-grow">
          {description}
        </p>
        
        {/* Action Link (Download) - Always at the bottom */}
        {downloadUrl ? (
          <a 
            href={downloadUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tool-card-download text-gray-800 font-semibold mt-auto cursor-pointer hover:text-gray-900 transition duration-150 inline-block"
          >
            Download
          </a>
        ) : (
          <p className="tool-card-download text-gray-800 font-semibold mt-auto cursor-pointer hover:text-gray-900 transition duration-150">
            Download
          </p>
        )}
      </div>
    </div>
  );
};

export default ToolCard;