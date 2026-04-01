'use client';

import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { fadeUp, standardViewport } from '@/components/shared/AnimationConfig';

interface CategoryFilterProps {
  categories: string[];
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export function BlogCategoryFilter({
  categories,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
}: CategoryFilterProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={standardViewport}
      className="relative overflow-hidden rounded-3xl border border-purple-100/80 bg-white p-6 shadow-[0_24px_65px_-40px_rgba(116,20,255,0.45)]"
    >
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-winalia-violet/5 via-transparent to-winalia-rose/5"
        animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'], opacity: [0.2, 0.3, 0.2] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'linear', repeatType: 'loop' }}
        style={{ backgroundSize: '200% 200%', willChange: 'background-position, opacity' }}
      />
      
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-gray-900 mb-3">Browse by category</h3>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  activeCategory === category
                    ? 'bg-gradient-to-r from-winalia-violet to-winalia-rose text-white shadow-md'
                    : 'bg-white/80 text-purple-700 hover:bg-purple-50 border border-purple-100/60'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="relative group">
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-purple-100 bg-white/80 py-2 pl-10 pr-4 text-sm text-gray-900 placeholder-gray-400 focus:border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-300/20 sm:w-64 transition-all hover:bg-white"
            />
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-purple-400 group-hover:text-purple-600 transition-colors" />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <span className="sr-only">Clear search</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
