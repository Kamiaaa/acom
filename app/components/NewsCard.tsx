// components/NewsCard.tsx
import React from 'react';
import { FaCalendarAlt, FaArrowRight } from 'react-icons/fa';

const NewsCard: React.FC = () => {
  // Sample data - no props needed
  const newsData = {
    title: 'A Bangladeshi tech entrepreneur taking his countrys flag to the world',
    description: 'The latest version of Next.js introduces revolutionary features like server actions, partial prerendering, and enhanced caching mechanisms that significantly boost web application performance.',
    imageUrl: 'https://images.unsplash.com/photo-1573164574572-cb89e39749b4?q=80&w=869&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    date: new Date(),
    url: '#',
    category: 'Technology',
    readTime: '5 min read',
    featured: true
  };

  // Safe date formatting function
  const formatDate = (dateInput: Date | string): string => {
    try {
      const dateObj = typeof dateInput === 'string' 
        ? new Date(dateInput) 
        : dateInput;
      
      // Check if date is valid
      if (isNaN(dateObj.getTime())) {
        return 'Invalid date';
      }
      
      return dateObj.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    }
  };

  return (
    <div className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg dark:shadow-gray-900/50 overflow-hidden hover:shadow-2xl dark:hover:shadow-gray-900 transition-all duration-300 transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700 flex flex-col h-full">
      {/* Image Container */}
      <div className="relative h-56 w-full overflow-hidden">
        {/* Category Badge */}
        <div className="absolute top-4 left-4 z-10">
          <span className="px-3 py-1 bg-blue-600 dark:bg-blue-500 text-white text-xs font-semibold rounded-full">
            {newsData.category}
          </span>
        </div>
        
        {/* Featured Badge */}
        {newsData.featured && (
          <div className="absolute top-4 right-4 z-10">
            <span className="px-3 py-1 bg-red-500 text-white text-xs font-semibold rounded-full flex items-center gap-1">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              Featured
            </span>
          </div>
        )}

        {/* Image */}
        <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 group-hover:scale-105 transition-transform duration-500">
          <img
            src={newsData.imageUrl}
            alt={newsData.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex-1 flex flex-col">
        {/* Date and Author */}
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-3">
          <span className="flex items-center gap-2">
            <FaCalendarAlt className="w-3 h-3" />
            {formatDate(newsData.date)}
          </span>
          <span className="flex items-center gap-1">
            <span className="w-1 h-1 bg-gray-400 dark:bg-gray-500 rounded-full"></span>
            {newsData.readTime}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 leading-tight group-hover:text-pink-800 dark:group-hover:text-pink-600 transition-colors duration-300 line-clamp-2">
          <a href={newsData.url}>
            {newsData.title}
          </a>
        </h3>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed line-clamp-3 flex-1">
          {newsData.description}
        </p>

        {/* Read More Button */}
        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700">
          <a
            href={newsData.url}
            className="inline-flex items-center gap-2 text-pink-800 dark:text-pink-600 font-semibold text-sm hover:text-pink-800 dark:hover:text-blue-300 transition-colors duration-300 group/btn"
          >
            <span>Read More</span>
            <FaArrowRight className="w-3 h-3 transform group-hover/btn:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;