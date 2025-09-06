// src/pages/QuranViewer.jsx
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, BookOpen, Copy, Share2, Play, Pause, Heart } from 'lucide-react';
import useQuran from '../hooks/useQuran';
import SurahList from '../components/SurahList';
import AnimatedSection from '../components/AnimatedSection';

const QuranViewer = () => {
  const {
    surahs,
    loading,
    error,
    currentSurah,
    searchResults,
    favorites,
    likedAyahs,
    fetchSurah,
    searchInQuran,
    toggleFavorite,
    toggleLike
  } = useQuran();

  const [selectedSurah, setSelectedSurah] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [audio, setAudio] = useState(null);
  const [selectedEdition, setSelectedEdition] = useState('urd.ahmedali');

  const editions = [
    { value: 'quran-uthmani', label: 'Arabic (Uthmani)' },
    { value: 'urd.ahmedali', label: 'Urdu (Ahmed Ali)' },
    { value: 'eng.saheeh', label: 'English (Saheeh)' },
    { value: 'eng.ahmedali', label: 'English (Ahmed Ali)' }
  ];

  const handleSurahSelect = async (surah) => {
    setSelectedSurah(surah);
    await fetchSurah(surah.number, selectedEdition);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      searchInQuran(searchTerm);
    }
  };

  const playAudio = (ayahNumber) => {
    if (audio) {
      audio.pause();
    }
    
    const newAudio = new Audio(
      `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${ayahNumber}.mp3`
    );
    
    newAudio.play();
    setAudio(newAudio);
    setIsPlaying(true);
    
    newAudio.onended = () => {
      setIsPlaying(false);
      setAudio(null);
    };
  };

  const stopAudio = () => {
    if (audio) {
      audio.pause();
      setIsPlaying(false);
      setAudio(null);
    }
  };

  const copyAyah = (text) => {
    navigator.clipboard.writeText(text);
  };

  const shareAyah = (ayah) => {
    if (navigator.share) {
      navigator.share({
        title: `Surah ${currentSurah.englishName} - Ayah ${ayah.numberInSurah}`,
        text: `${ayah.text}\n\n${ayah.translation}`,
        url: window.location.href
      });
    } else {
      copyAyah(`${ayah.text}\n\n${ayah.translation}`);
    }
  };

  useEffect(() => {
    if (selectedSurah) {
      fetchSurah(selectedSurah.number, selectedEdition);
    }
  }, [selectedEdition]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <AnimatedSection className="text-center mb-8">
          <h1 className="text-4xl font-bold text-green-800 mb-4">Quran-e-Pak</h1>
          <p className="text-xl text-gray-600">Allah ki kitab ko samjhein aur parhein</p>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Surah List */}
          <div className="lg:col-span-1">
            <AnimatedSection delay={0.2}>
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
                <h2 className="text-xl font-bold text-green-800 mb-4">Surah List</h2>
                <SurahList 
                  surahs={surahs} 
                  onSelectSurah={handleSurahSelect}
                  selectedSurah={selectedSurah}
                  loading={loading}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              </div>
            </AnimatedSection>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Search Section */}
            <AnimatedSection delay={0.3}>
              <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                <form onSubmit={handleSearch} className="flex gap-4 mb-4">
                  <div className="flex-grow relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                    <input
                      type="text"
                      placeholder="Quran mein search karein..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                  >
                    Search
                  </button>
                </form>

                <div className="flex items-center gap-4">
                  <span className="text-gray-700">Translation:</span>
                  <select
                    value={selectedEdition}
                    onChange={(e) => setSelectedEdition(e.target.value)}
                    className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                  >
                    {editions.map(edition => (
                      <option key={edition.value} value={edition.value}>
                        {edition.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </AnimatedSection>

            {/* Search Results or Surah Content */}
            <AnimatedSection delay={0.4}>
              {searchTerm && searchResults.length > 0 ? (
                <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                  <h3 className="text-xl font-bold text-green-800 mb-4">
                    Search Results ({searchResults.length} milay)
                  </h3>
                  <div className="space-y-4">
                    {searchResults.map((result, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-4 border-b border-gray-100 hover:bg-green-50 rounded-lg"
                      >
                        <p className="arabic-text text-2xl text-right text-green-800 mb-2">
                          {result.text}
                        </p>
                        <p className="text-gray-700 mb-2">{result.translation}</p>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span>Surah {result.surah.englishName} (Ayah {result.numberInSurah})</span>
                          <div className="flex gap-2">
                            <button onClick={() => copyAyah(result.text)} className="text-green-600 hover:text-green-800">
                              <Copy className="h-4 w-4" />
                            </button>
                            <button onClick={() => shareAyah(result)} className="text-blue-600 hover:text-blue-800">
                              <Share2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ) : null}

              {currentSurah ? (
                <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
                  {/* Surah Header */}
                  <div className="bg-gradient-to-r from-green-600 to-emerald-600 p-6 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-2xl font-bold">
                          {currentSurah.englishName} ({currentSurah.name})
                        </h2>
                        <p className="opacity-90">
                          {currentSurah.revelationType === 'Meccan' ? 'Makki' : 'Madani'} Surah • 
                          {currentSurah.numberOfAyahs} Ayat
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleFavorite(currentSurah.number)}
                          className={`p-2 rounded-full ${
                            favorites.includes(currentSurah.number)
                              ? 'text-red-500 bg-white bg-opacity-20'
                              : 'text-white hover:bg-white hover:bg-opacity-20'
                          }`}
                        >
                          <Heart 
                            className={`h-5 w-5 ${favorites.includes(currentSurah.number) ? 'fill-current' : ''}`} 
                          />
                        </button>
                        <div className="text-3xl font-arabic">
                          {currentSurah.name}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ayahs */}
                  <div className="p-6">
                    <AnimatePresence>
                      {currentSurah.ayahs.map((ayah, index) => (
                        <motion.div
                          key={ayah.number}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="p-6 border-b border-gray-100 last:border-b-0 hover:bg-green-50 rounded-lg group"
                        >
                          <div className="flex items-start justify-between mb-4">
                            <span className="bg-green-100 text-green-800 w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium">
                              {ayah.numberInSurah}
                            </span>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button 
                                onClick={() => isPlaying ? stopAudio() : playAudio(ayah.number)}
                                className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200"
                              >
                                {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                              </button>
                              <button 
                                onClick={() => copyAyah(ayah.text)}
                                className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200"
                              >
                                <Copy className="h-4 w-4" />
                              </button>
                              <button 
                                onClick={() => shareAyah(ayah)}
                                className="p-2 bg-amber-100 text-amber-600 rounded-full hover:bg-amber-200"
                              >
                                <Share2 className="h-4 w-4" />
                              </button>
                              <button 
                                onClick={() => toggleLike(ayah.number)}
                                className={`p-2 rounded-full ${
                                  likedAyahs.includes(ayah.number)
                                    ? 'bg-red-100 text-red-600'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                              >
                                <Heart 
                                  className={`h-4 w-4 ${likedAyahs.includes(ayah.number) ? 'fill-current' : ''}`} 
                                />
                              </button>
                            </div>
                          </div>

                          <p className="arabic-text text-3xl text-right text-green-800 mb-4 leading-loose">
                            {ayah.text}
                          </p>
                          
                          <p className="text-gray-700 text-lg mb-4 italic">
                            {ayah.translation}
                          </p>

                          <div className="flex items-center justify-between text-sm text-gray-500">
                            <span>Surah {currentSurah.englishName}, Ayah {ayah.numberInSurah}</span>
                            <span className="bg-gray-100 px-2 py-1 rounded">
                              Juz {ayah.juz}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
                  <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-gray-600 mb-2">
                    Quran Padhein
                  </h3>
                  <p className="text-gray-500">
                    Left side se koi Surah select karein ya upar search karein
                  </p>
                </div>
              )}
            </AnimatedSection>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
              <p className="text-gray-700">Loading...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuranViewer;