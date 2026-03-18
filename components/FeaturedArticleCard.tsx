// components/FeaturedArticleCard.tsx

interface FeaturedArticleCardProps {
  title: string;
  description: string;
  date: string;
}

const FeaturedArticleCard = ({ title, description, date }: FeaturedArticleCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-12">
      
      {/* 1. Left Highlight Section (The pink/purple block) */}
      {/* Used bg-indigo-100 or a custom shade to match the light purple/pink tone */}
      <div className="md:w-1/2 min-h-80 md:min-h-full bg-fuchsia-200" />

      {/* 2. Right Content Section */}
      <div className="p-8 md:w-1/2  min-h-80 flex flex-col justify-between">
        <div>
          {/* Main Title */}
          <h3 className="featured-article-title mb-3 hover:text-blue-700 cursor-pointer transition duration-150">
            {title}
          </h3>
          
          {/* Description */}
          <p className="featured-article-description mb-4">
            {description}
          </p>
        </div>
        
        {/* Date (at the bottom) */}
        <p className="featured-article-date mt-auto">{date}</p>
      </div>
    </div>
  );
};

export default FeaturedArticleCard;
