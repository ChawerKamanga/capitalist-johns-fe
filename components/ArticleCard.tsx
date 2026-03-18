// components/ArticleCard.tsx

interface ArticleCardProps {
  title: string;
  description: string;
  date: string;
}

const ArticleCard = ({ title, description, date }: ArticleCardProps) => {
  return (
    <div className="bg-white p-6 border-b border-r border-gray-100 h-full flex flex-col">
      
      {/* Article Title */}
      <h3 className="article-card-title mb-3 hover:text-blue-700 cursor-pointer transition duration-150">
        {title}
      </h3>
      
      {/* Description */}
      <p className="article-card-description mb-4 flex-grow">
        {description}
      </p>
      
      {/* Date */}
      <p className="article-card-date mt-auto">
        {date}
      </p>
    </div>
  );
};

export default ArticleCard;
