import React from 'react';

interface AIEcosystemCardProps {
  title: string;
  description: string;
  learnMoreText?: string;
  learnMoreUrl?: string;
  partners?: string[];
  hasColorHeader?: boolean;
}

// Reusable Card Component
const AIEcosystemCard = ({ 
  title, 
  description, 
  learnMoreText = "Learn more", 
  learnMoreUrl = "#",
  partners = [],
  hasColorHeader = true
}: AIEcosystemCardProps) => {
  return (
    <div className="min-w-72 max-w-sm bg-white rounded-lg shadow-lg overflow-hidden flex-shrink-0">
      {/* Conditional header bar */}
      {hasColorHeader && (
        <div className="h-2 bg-gradient-to-r from-purple-500 to-blue-500"></div>
      )}
      
      {/* Card content */}
      <div className="p-8">
        {/* Title */}
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          {title}
        </h2>
        
        {/* Description */}
        <p className="text-gray-600 text-lg leading-relaxed mb-8">
          {description}
        </p>
        
        {/* Learn more link */}
        <a 
          href={learnMoreUrl}
          className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium text-lg transition-colors"
        >
          {learnMoreText}
          <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>
      
      {/* Partners section */}
      {partners.length > 0 && (
        <div className="border-t border-gray-100 px-8 py-6">
          <div className="flex items-center justify-center space-x-8">
            {partners.map((partner, index) => (
              <span key={index} className="text-gray-600 font-semibold text-sm tracking-wide uppercase">
                {partner}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AIEcosystemCard