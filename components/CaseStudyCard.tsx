"use client";

import Image from "next/image"; 

interface CaseStudyProps {
  type: string;
  title: string;
  narrative: string;
  location: string;
  image: string;
}

const CaseStudyCard = ({ type, title, narrative, location, image }: CaseStudyProps) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col md:flex-row h-auto md:min-h-[16rem] mb-12 border border-gray-100">
      
      {/* Left Image Section */}
      <div className="md:w-1/3 min-h-[220px] md:min-h-full relative">
        <Image 
          src={image} 
          alt={title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw" // Good for performance
        />
      </div>

      {/* Right Content Section */}
      <div className="p-8 md:w-2/3 flex flex-col justify-center bg-white">
        <div>
          <div className="flex justify-between items-start mb-3">
            <p className="text-fuchsia-600 font-semibold font-dm-sans tracking-wide uppercase text-xs">
              {type}
            </p>
            <span className="text-gray-400 text-xs font-dm-sans font-medium uppercase tracking-wider">
              {location}
            </span>
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">
            {title}
          </h3>
          
          <p className="text-gray-700 leading-relaxed text-sm font-dm-sans">
            {narrative}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyCard;