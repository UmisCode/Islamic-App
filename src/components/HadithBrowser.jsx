import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Book, 
  Search, 
  Filter, 
  CheckCircle, 
  Copy,
  Share2,
  Heart,
  BookOpen,
  List,
  Grid,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const HadithBrowser = () => {
  const [collections, setCollections] = useState([]);
  const [books, setBooks] = useState([]);
  const [hadiths, setHadiths] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentCollection, setCurrentCollection] = useState('bukhari');
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    limit: 20
  });

  const [selectedBook, setSelectedBook] = useState('all');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('list');
  const [selectedHadith, setSelectedHadith] = useState(null);
  const [favorites, setFavorites] = useState([]);

  // API key from your account
  const API_KEY = '$2y$10$58y2GgGatBqMIOsvSc5b3OQSojYmLrKhTSNOTpvL06ijXlAnRLg2';

  // Load collections
  const loadCollections = useCallback(async () => {
    try {
      setLoading(true);
      const response = await fetch(`https://hadithapi.com/api/books?apiKey=${API_KEY}`);
      const data = await response.json();
      
      if (data.books) {
        // Group books by collection
        const collectionsMap = {};
        data.books.forEach(book => {
          if (!collectionsMap[book.bookSlug]) {
            collectionsMap[book.bookSlug] = {
              collection: book.bookSlug,
              name: book.bookName,
              totalHadith: 0
            };
          }
          collectionsMap[book.bookSlug].totalHadith += book.totalHadith;
        });
        
        const collectionsList = Object.values(collectionsMap);
        setCollections(collectionsList);
        setError(null);
      } else {
        throw new Error('Failed to load collections');
      }
    } catch (err) {
      setError('Failed to load collections: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, [API_KEY]);

  // Load books for a collection
  const loadBooks = useCallback(async (collectionName) => {
    try {
      setLoading(true);
      const response = await fetch(`https://hadithapi.com/api/books?apiKey=${API_KEY}&book=${collectionName}`);
      const data = await response.json();
      
      if (data.books) {
        setBooks(data.books);
        setCurrentCollection(collectionName);
        setError(null);
      } else {
        throw new Error('Failed to load books');
      }
    } catch (err) {
      setError('Failed to load books: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, [API_KEY]);

  // Load hadiths
  const loadHadiths = useCallback(async (collectionName, bookId = null, page = 1) => {
    try {
      setLoading(true);
      let url = `https://hadithapi.com/api/hadiths?apiKey=${API_KEY}&book=${collectionName}&page=${page}`;
      
      if (bookId && bookId !== 'all') {
        url += `&chapter=${bookId}`;
      }
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.hadiths) {
        // Format hadiths to match our expected structure
        const formattedHadiths = data.hadiths.map(hadith => ({
          id: hadith.hadithId,
          collection: collectionName,
          bookNumber: hadith.bookId,
          hadithNumber: hadith.hadithNumber,
          arabic: hadith.hadithText,
          urdu: hadith.urdu,
          english: hadith.english,
          grade: hadith.grading || 'Not graded',
          topic: hadith.chapter?.chapterName || 'Unknown',
          narrator: hadith.narrator || 'Unknown'
        }));
        
        setHadiths(formattedHadiths);
        setPagination({
          page: data.meta.currentPage,
          totalPages: data.meta.lastPage,
          total: data.meta.total,
          limit: data.meta.perPage
        });
        setError(null);
      } else {
        throw new Error('Failed to load hadiths');
      }
    } catch (err) {
      setError('Failed to load hadiths: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, [API_KEY]);

  // Search hadiths
  const searchHadiths = useCallback(async (query, collectionName = null) => {
    try {
      setLoading(true);
      let url = `https://hadithapi.com/api/search?apiKey=${API_KEY}&q=${encodeURIComponent(query)}`;
      
      if (collectionName) {
        url += `&book=${collectionName}`;
      }
      
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.hadiths) {
        const formattedResults = data.hadiths.map(hadith => ({
          id: hadith.hadithId,
          collection: hadith.book.bookSlug,
          bookNumber: hadith.bookId,
          hadithNumber: hadith.hadithNumber,
          arabic: hadith.hadithText,
          urdu: hadith.urdu,
          english: hadith.english,
          grade: hadith.grading || 'Not graded',
          topic: hadith.chapter?.chapterName || 'Unknown',
          narrator: hadith.narrator || 'Unknown'
        }));
        
        setSearchResults(formattedResults);
        setError(null);
      } else {
        throw new Error('Search returned no results');
      }
    } catch (err) {
      setError('Search failed: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, [API_KEY]);

  const clearSearch = useCallback(() => {
    setSearchResults([]);
  }, []);

  useEffect(() => {
    loadCollections();
  }, [loadCollections]);

  useEffect(() => {
    if (currentCollection) {
      loadBooks(currentCollection);
      loadHadiths(currentCollection);
    }
  }, [currentCollection, loadBooks, loadHadiths]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      searchHadiths(searchTerm, currentCollection || null);
    }
  };

  const handleCollectionChange = (collection) => {
    setSelectedBook('all');
    setSelectedTopic('all');
    setSearchTerm('');
    clearSearch();
    loadBooks(collection);
    loadHadiths(collection);
  };

  const handleBookSelect = (bookId) => {
    setSelectedBook(bookId);
    loadHadiths(currentCollection, bookId);
  };

  const copyHadith = (text) => {
    navigator.clipboard.writeText(text);
  };

  const shareHadith = (hadith) => {
    if (navigator.share) {
      navigator.share({
        title: `Hadith from ${hadith.collection}`,
        text: `${hadith.arabic}\n\n${hadith.urdu}\n\n${hadith.english}`,
        url: window.location.href
      });
    } else {
      copyHadith(`${hadith.arabic}\n\n${hadith.urdu}\n\n${hadith.english}`);
    }
  };

  const toggleFavorite = (hadith) => {
    setFavorites(prev => {
      const isFavorited = prev.some(fav => fav.id === hadith.id);
      if (isFavorited) {
        return prev.filter(fav => fav.id !== hadith.id);
      } else {
        return [...prev, hadith];
      }
    });
  };

  const isFavorited = (hadith) => {
    return favorites.some(fav => fav.id === hadith.id);
  };

  const loadMoreHadiths = () => {
    if (pagination.page < pagination.totalPages) {
      loadHadiths(currentCollection, selectedBook !== 'all' ? selectedBook : null, pagination.page + 1);
    }
  };

  const goToPrevPage = () => {
    if (pagination.page > 1) {
      loadHadiths(currentCollection, selectedBook !== 'all' ? selectedBook : null, pagination.page - 1);
    }
  };

  const goToNextPage = () => {
    if (pagination.page < pagination.totalPages) {
      loadHadiths(currentCollection, selectedBook !== 'all' ? selectedBook : null, pagination.page + 1);
    }
  };

  if (loading && (!hadiths.length && !searchResults.length)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-green-50 to-amber-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-amber-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-green-800 mb-4">Hadith Browser</h1>
          <p className="text-xl text-gray-600">Explore the teachings of Prophet Muhammad (SAW)</p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Collections and Filters */}
          <div className="lg:col-span-1">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-4"
            >
              <h2 className="text-xl font-bold text-green-800 mb-4">Collections</h2>
              
              {/* Collections List */}
              <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
                {collections.map((collection) => (
                  <button
                    key={collection.collection}
                    onClick={() => handleCollectionChange(collection.collection)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      currentCollection === collection.collection
                        ? 'bg-green-100 text-green-800 border-2 border-green-600'
                        : 'bg-gray-50 hover:bg-green-50 hover:border-green-300 border-2 border-transparent'
                    }`}
                  >
                    <div className="font-medium">{collection.name}</div>
                    <div className="text-sm text-gray-500">{collection.totalHadith} hadiths</div>
                  </button>
                ))}
              </div>

              {/* Books List */}
              {books.length > 0 && (
                <>
                  <h3 className="text-lg font-semibold text-green-800 mb-3">Books</h3>
                  <div className="space-y-2 mb-6 max-h-96 overflow-y-auto">
                    <button
                      onClick={() => handleBookSelect('all')}
                      className={`w-full text-left p-2 rounded-lg transition-colors ${
                        selectedBook === 'all'
                          ? 'bg-green-100 text-green-800'
                          : 'hover:bg-gray-100'
                      }`}
                    >
                      All Books
                    </button>
                    {books.map((book) => (
                      <button
                        key={book.bookId}
                        onClick={() => handleBookSelect(book.bookId)}
                        className={`w-full text-left p-2 rounded-lg transition-colors ${
                          selectedBook === book.bookId
                            ? 'bg-green-100 text-green-800'
                            : 'hover:bg-gray-100'
                        }`}
                      >
                        {book.bookName}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {/* Topics Filter */}
              <h3 className="text-lg font-semibold text-green-800 mb-3">Topics</h3>
              <div className="space-y-2">
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="all">All Topics</option>
                  <option value="faith">Faith</option>
                  <option value="prayer">Prayer</option>
                  <option value="charity">Charity</option>
                  <option value="fasting">Fasting</option>
                  <option value="pilgrimage">Pilgrimage</option>
                  <option value="purification">Purification</option>
                  <option value="marriage">Marriage</option>
                  <option value="business">Business</option>
                  <option value="knowledge">Knowledge</option>
                  <option value="repentance">Repentance</option>
                </select>
              </div>
            </motion.div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Search and Controls */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 mb-6"
            >
              <div className="flex flex-col md:flex-row gap-4 mb-4">
                <div className="flex-grow relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                  <input
                    type="text"
                    placeholder="Search in hadith..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={handleSearch}
                  className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
                >
                  Search
                </button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-gray-700">View:</span>
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-green-100 text-green-800' : 'text-gray-500'}`}
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-green-100 text-green-800' : 'text-gray-500'}`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>

                {pagination.total > 0 && (
                  <span className="text-gray-600">
                    Showing {hadiths.length} of {pagination.total} hadiths
                  </span>
                )}
              </div>
            </motion.div>

            {/* Content */}
            {searchTerm && searchResults.length > 0 ? (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-2xl shadow-lg p-6 mb-6"
              >
                <h3 className="text-xl font-bold text-green-800 mb-4">
                  Search Results ({searchResults.length} found)
                </h3>
                <div className="space-y-4">
                  {searchResults.map((hadith, index) => (
                    <motion.div
                      key={hadith.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="p-6 border-b border-gray-100 hover:bg-green-50 rounded-lg cursor-pointer"
                      onClick={() => setSelectedHadith(hadith)}
                    >
                      <p className="arabic-text text-2xl text-right text-green-800 mb-3 leading-loose">
                        {hadith.arabic}
                      </p>
                      <p className="text-gray-700 mb-3">{hadith.english}</p>
                      <p className="text-gray-600 mb-4">{hadith.urdu}</p>
                      
                      <div className="flex items-center justify-between text-sm text-gray-500">
                        <div className="flex items-center gap-4">
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                            {hadith.collection}
                          </span>
                          <span>Book {hadith.bookNumber}, Hadith {hadith.hadithNumber}</span>
                        </div>
                        <div className="flex gap-2">
                          <button onClick={(e) => { e.stopPropagation(); copyHadith(hadith.arabic); }} className="text-green-600 hover:text-green-800">
                            <Copy className="h-4 w-4" />
                          </button>
                          <button onClick={(e) => { e.stopPropagation(); shareHadith(hadith); }} className="text-blue-600 hover:text-blue-800">
                            <Share2 className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={(e) => { e.stopPropagation(); toggleFavorite(hadith); }} 
                            className={`${isFavorited(hadith) ? 'text-red-500' : 'text-gray-500'} hover:text-red-600`}
                          >
                            <Heart className={`h-4 w-4 ${isFavorited(hadith) ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <>
                {/* Hadiths Grid/List View */}
                <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 gap-6' : 'space-y-6'}>
                  <AnimatePresence>
                    {hadiths.map((hadith, index) => (
                      <motion.div
                        key={hadith.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.05 }}
                        className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer ${
                          viewMode === 'grid' ? 'p-4' : 'p-6'
                        }`}
                        onClick={() => setSelectedHadith(hadith)}
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                              {hadith.collection}
                            </span>
                          </div>
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                            hadith.grade.includes('Sahih') ? 'bg-emerald-100 text-emerald-800' : 
                            hadith.grade === 'Hasan' ? 'bg-amber-100 text-amber-800' : 
                            'bg-blue-100 text-blue-800'
                          }`}>
                            <CheckCircle className="h-4 w-4 mr-1" />
                            {hadith.grade}
                          </span>
                        </div>

                        <div className="mb-4">
                          <p className={`arabic-text text-right text-green-800 mb-3 leading-loose ${
                            viewMode === 'grid' ? 'text-xl' : 'text-2xl'
                          }`}>
                            {hadith.arabic}
                          </p>
                          <p className={`text-gray-700 mb-2 ${viewMode === 'grid' ? 'line-clamp-2' : ''}`}>
                            {hadith.english}
                          </p>
                          {viewMode === 'list' && (
                            <p className="text-gray-600">{hadith.urdu}</p>
                          )}
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div>
                            <span>Book {hadith.bookNumber}, Hadith {hadith.hadithNumber}</span>
                            <span className="bg-gray-100 px-2 py-1 rounded ml-2">#{hadith.topic}</span>
                          </div>
                          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button onClick={(e) => { e.stopPropagation(); copyHadith(hadith.arabic); }} className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200">
                              <Copy className="h-4 w-4" />
                            </button>
                            <button onClick={(e) => { e.stopPropagation(); shareHadith(hadith); }} className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
                              <Share2 className="h-4 w-4" />
                            </button>
                            <button 
                              onClick={(e) => { e.stopPropagation(); toggleFavorite(hadith); }} 
                              className={`p-2 rounded-full hover:bg-amber-200 ${isFavorited(hadith) ? 'bg-amber-100 text-amber-600' : 'text-gray-500'}`}
                            >
                              <Heart className={`h-4 w-4 ${isFavorited(hadith) ? 'fill-current' : ''}`} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Pagination Controls */}
                {pagination.total > pagination.limit && (
                  <div className="flex items-center justify-between mt-8">
                    <button
                      onClick={goToPrevPage}
                      disabled={pagination.page === 1}
                      className="flex items-center px-4 py-2 bg-white rounded-lg shadow text-green-700 disabled:opacity-50"
                    >
                      <ChevronLeft className="h-5 w-5" />
                      <span>Previous</span>
                    </button>
                    
                    <div className="text-gray-600">
                      Page {pagination.page} of {pagination.totalPages}
                    </div>
                    
                    <button
                      onClick={goToNextPage}
                      disabled={pagination.page === pagination.totalPages}
                      className="flex items-center px-4 py-2 bg-white rounded-lg shadow text-green-700 disabled:opacity-50"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </>
            )}

            {/* Empty State */}
            {!loading && hadiths.length === 0 && !searchTerm && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-2xl shadow-lg p-12 text-center"
              >
                <BookOpen className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">
                  Hadith Explore Karein
                </h3>
                <p className="text-gray-500">
                  Left side se koi collection select karein ya upar search karein
                </p>
              </motion.div>
            )}
          </div>
        </div>

        {/* Hadith Detail Modal */}
        <AnimatePresence>
          {selectedHadith && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setSelectedHadith(null)}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-bold text-green-800">Hadith Details</h2>
                    <button
                      onClick={() => setSelectedHadith(null)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                        {selectedHadith.collection}
                      </span>
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                        selectedHadith.grade.includes('Sahih') ? 'bg-emerald-100 text-emerald-800' : 
                        selectedHadith.grade === 'Hasan' ? 'bg-amber-100 text-amber-800' : 
                        'bg-blue-100 text-blue-800'
                      }`}>
                        <CheckCircle className="h-4 w-4 mr-1" />
                        {selectedHadith.grade}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      Book {selectedHadith.bookNumber}, Hadith {selectedHadith.hadithNumber}
                    </span>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-green-800 mb-3">Arabic</h3>
                      <p className="arabic-text text-3xl text-right text-green-800 leading-loose">
                        {selectedHadith.arabic}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-green-800 mb-3">English Translation</h3>
                      <p className="text-gray-700 text-lg italic">
                        "{selectedHadith.english}"
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-green-800 mb-3">Urdu Translation</h3>
                      <p className="text-gray-700 text-lg">
                        {selectedHadith.urdu}
                      </p>
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div>
                        <span className="bg-gray-100 px-2 py-1 rounded">#{selectedHadith.topic}</span>
                        <span className="ml-3">Narrated by: {selectedHadith.narrator}</span>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => copyHadith(selectedHadith.arabic)} className="p-2 bg-green-100 text-green-600 rounded-full hover:bg-green-200">
                          <Copy className="h-4 w-4" />
                        </button>
                        <button onClick={() => shareHadith(selectedHadith)} className="p-2 bg-blue-100 text-blue-600 rounded-full hover:bg-blue-200">
                          <Share2 className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => toggleFavorite(selectedHadith)} 
                          className={`p-2 rounded-full ${isFavorited(selectedHadith) ? 'bg-amber-100 text-amber-600' : 'bg-gray-100 text-gray-600'} hover:bg-amber-200`}
                        >
                          <Heart className={`h-4 w-4 ${isFavorited(selectedHadith) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading Overlay */}
        {loading && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-8 rounded-2xl text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
              <p className="text-gray-700">Loading hadiths...</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-xl max-w-md">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default HadithBrowser;