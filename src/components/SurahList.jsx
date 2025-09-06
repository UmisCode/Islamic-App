// src/components/SurahList.jsx
import { Heart, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

const SurahList = ({ surahs, onSelectSurah, selectedSurah, loading, favorites, toggleFavorite }) => {
  if (loading) {
    return (
      <div className="space-y-3">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="h-16 bg-gray-200 rounded-lg animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
      {surahs.map((surah) => (
        <motion.div
          key={surah.number}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: surah.number * 0.01 }}
          onClick={() => onSelectSurah(surah)}
          className={`p-3 rounded-lg cursor-pointer transition-all hover:bg-green-50 flex items-center justify-between ${
            selectedSurah?.number === surah.number
              ? 'bg-green-100 border-l-4 border-green-600'
              : 'bg-white border border-gray-100'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="bg-green-100 text-green-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium">
              {surah.number}
            </div>
            <div>
              <h3 className="font-medium text-gray-800">{surah.englishName}</h3>
              <p className="text-sm text-gray-600">{surah.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-500">
              {surah.numberOfAyahs} Ayat
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(surah.number);
              }}
              className={`p-1 rounded-full ${
                favorites.includes(surah.number)
                  ? 'text-red-500'
                  : 'text-gray-300 hover:text-red-300'
              }`}
            >
              <Heart 
                className={`h-4 w-4 ${favorites.includes(surah.number) ? 'fill-current' : ''}`} 
              />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default SurahList;