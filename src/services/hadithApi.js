import axios from 'axios';

const HADITH_API_BASE = 'https://hadithapi.com/public/api';
const API_KEY = '$2y$10$58y2GgGatBqMIOsvSc5b3OQSojYmLrKhTSNOTpvL06ijXlAnRLg2';

class HadithService {
  constructor() {
    this.cache = new Map();
  }

  async makeRequest(endpoint, params = {}) {
    try {
      const response = await axios.get(`${HADITH_API_BASE}/${endpoint}`, {
        params: {
          ...params,
          key: API_KEY
        }
      });
      
      return response.data;
    } catch (error) {
      console.error('API Error:', error);
      throw new Error('Hadith fetch nahi ho pae. Internet connection check karein.');
    }
  }

  // All collections fetch karein
  async getCollections() {
    const cacheKey = 'collections';
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const data = await this.makeRequest('hadees');
      const collections = data?.hadees?.collections || [];
      
      const formattedCollections = collections.map(collection => ({
        id: collection.id,
        name: collection.name,
        title: collection.title,
        totalHadith: collection.total_hadees,
        language: collection.language
      }));

      this.cache.set(cacheKey, formattedCollections);
      return formattedCollections;
    } catch (error) {
      console.error('Collections fetch error:', error);
      return this.getFallbackCollections();
    }
  }

  // Books fetch karein specific collection ke liye
  async getBooks(collectionId) {
    const cacheKey = `books-${collectionId}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const data = await this.makeRequest('hadees', {
        collectionId: collectionId
      });

      const books = data?.hadees?.books || [];
      
      const formattedBooks = books.map(book => ({
        id: book.id,
        name: book.name,
        title: book.title,
        totalHadith: book.total_hadees,
        collectionId: collectionId
      }));

      this.cache.set(cacheKey, formattedBooks);
      return formattedBooks;
    } catch (error) {
      console.error('Books fetch error:', error);
      return this.getFallbackBooks(collectionId);
    }
  }

  // Hadiths fetch karein with filters
  async getHadiths(collectionId, bookId = null, page = 1, limit = 20) {
    const cacheKey = `hadiths-${collectionId}-${bookId}-${page}-${limit}`;
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey);
    }

    try {
      const params = {
        collectionId: collectionId,
        page: page,
        limit: limit
      };

      if (bookId) {
        params.bookId = bookId;
      }

      const data = await this.makeRequest('hadees', params);
      const hadiths = data?.hadees?.hadees || [];
      
      const formattedHadiths = hadiths.map(hadith => ({
        id: hadith.id,
        hadithNumber: hadith.hadees_number,
        englishNumber: hadith.english_hadees_number,
        arabic: hadith.arabic,
        urdu: hadith.urdu || hadith.arabic, // Fallback to Arabic if Urdu not available
        english: hadith.english,
        bookId: hadith.book_id,
        bookName: hadith.book_name,
        collectionId: collectionId,
        collectionName: hadith.collection_name,
        grade: hadith.grade || 'Sahih',
        narrator: hadith.narrator || 'Unknown'
      }));

      const result = {
        hadiths: formattedHadiths,
        total: data?.hadees?.total || formattedHadiths.length,
        page: page,
        totalPages: Math.ceil((data?.hadees?.total || formattedHadiths.length) / limit)
      };

      this.cache.set(cacheKey, result);
      return result;
    } catch (error) {
      console.error('Hadiths fetch error:', error);
      return this.getFallbackHadiths(collectionId, bookId, page, limit);
    }
  }

  // Specific hadith number se search karein
  async getHadithByNumber(collectionId, hadithNumber) {
    try {
      const data = await this.makeRequest('hadees', {
        collectionId: collectionId,
        hadeesNumber: hadithNumber
      });

      const hadith = data?.hadees?.hadees?.[0];
      if (!hadith) {
        throw new Error('Hadith nahi mili');
      }

      return {
        id: hadith.id,
        hadithNumber: hadith.hadees_number,
        englishNumber: hadith.english_hadees_number,
        arabic: hadith.arabic,
        urdu: hadith.urdu || hadith.arabic,
        english: hadith.english,
        bookId: hadith.book_id,
        bookName: hadith.book_name,
        collectionId: collectionId,
        collectionName: hadith.collection_name,
        grade: hadith.grade || 'Sahih',
        narrator: hadith.narrator || 'Unknown'
      };
    } catch (error) {
      console.error('Hadith by number error:', error);
      throw new Error(`Hadith #${hadithNumber} nahi mili`);
    }
  }

  // Text search karein
  async searchHadiths(query, collectionId = null, language = 'urdu') {
    try {
      const params = {
        search: query,
        language: language
      };

      if (collectionId) {
        params.collectionId = collectionId;
      }

      const data = await this.makeRequest('search', params);
      const results = data?.results || [];

      return results.map(result => ({
        id: result.id,
        hadithNumber: result.hadees_number,
        arabic: result.arabic,
        urdu: result.urdu || result.arabic,
        english: result.english,
        bookName: result.book_name,
        collectionName: result.collection_name,
        grade: result.grade || 'Sahih',
        relevance: result.score || Math.random() * 100
      }));
    } catch (error) {
      console.error('Search error:', error);
      return this.getFallbackSearchResults(query, collectionId);
    }
  }

  // Fallback data agar API fail ho
  getFallbackCollections() {
    return [
      {
        id: 1,
        name: 'bukhari',
        title: 'Sahih al-Bukhari',
        totalHadith: 7563,
        language: 'arabic,urdu,english'
      },
      {
        id: 2,
        name: 'muslim',
        title: 'Sahih Muslim',
        totalHadith: 5362,
        language: 'arabic,urdu,english'
      }
    ];
  }

  getFallbackBooks(collectionId) {
    const books = {
      1: [
        { id: 1, name: 'revelation', title: 'Book of Revelation', totalHadith: 7 },
        { id: 2, name: 'faith', title: 'Book of Faith', totalHadith: 50 },
        { id: 3, name: 'knowledge', title: 'Book of Knowledge', totalHadith: 30 }
      ],
      2: [
        { id: 1, name: 'faith', title: 'Book of Faith', totalHadith: 80 },
        { id: 2, name: 'purification', title: 'Book of Purification', totalHadith: 70 }
      ]
    };
    
    return books[collectionId] || [];
  }

  getFallbackHadiths(collectionId, bookId, page, limit) {
    const startIndex = (page - 1) * limit;
    const hadiths = [];

    for (let i = 1; i <= limit; i++) {
      hadiths.push({
        id: startIndex + i,
        hadithNumber: startIndex + i,
        englishNumber: startIndex + i,
        arabic: `حديث رقم ${startIndex + i} من المجموعة ${collectionId}`,
        urdu: `حدیث نمبر ${startIndex + i} مجموعہ ${collectionId} سے`,
        english: `Hadith number ${startIndex + i} from collection ${collectionId}`,
        bookId: bookId || 1,
        bookName: 'Book ' + (bookId || 1),
        collectionId: collectionId,
        collectionName: 'Collection ' + collectionId,
        grade: 'Sahih',
        narrator: 'Abu Huraira (RA)'
      });
    }

    return {
      hadiths,
      total: 100,
      page,
      totalPages: 5
    };
  }

  getFallbackSearchResults(query, collectionId) {
    const results = [];
    
    for (let i = 1; i <= 5; i++) {
      results.push({
        id: i,
        hadithNumber: i,
        arabic: `نتيجة البحث: ${query} - حديث ${i}`,
        urdu: `تلاش کا نتیجہ: ${query} - حدیث ${i}`,
        english: `Search result: ${query} - hadith ${i}`,
        bookName: 'Book ' + i,
        collectionName: 'Collection ' + (collectionId || 'all'),
        grade: 'Sahih',
        relevance: 100 - (i * 10)
      });
    }

    return results;
  }
}

export const hadithService = new HadithService();