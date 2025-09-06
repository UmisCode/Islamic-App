import React, { createContext, useContext, useState, useCallback } from 'react';
import { hadithService } from '../services/hadithApi';

const HadithContext = createContext();

export function useHadith() {
  return useContext(HadithContext);
}

export function HadithProvider({ children }) {
  const [collections, setCollections] = useState([]);
  const [books, setBooks] = useState([]);
  const [hadiths, setHadiths] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentCollection, setCurrentCollection] = useState(null);
  const [currentBook, setCurrentBook] = useState(null);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
    total: 0,
    limit: 20
  });

  const loadCollections = useCallback(async () => {
    try {
      setLoading(true);
      const data = await hadithService.getCollections();
      setCollections(data);
      setError(null);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const loadBooks = useCallback(async (collectionName) => {
    try {
      setLoading(true);
      const data = await hadithService.getBooks(collectionName);
      setBooks(data);
      setCurrentCollection(collectionName);
      setError(null);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const loadHadiths = useCallback(async (collectionName, bookId = null, page = 1) => {
    try {
      setLoading(true);
      const data = await hadithService.getHadiths(collectionName, bookId, page, pagination.limit);
      setHadiths(data.hadiths);
      setPagination(prev => ({
        ...prev,
        page: data.page,
        totalPages: data.totalPages,
        total: data.total
      }));
      setError(null);
      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [pagination.limit]);

  const searchHadiths = useCallback(async (query, collectionName = null) => {
    try {
      setLoading(true);
      const results = await hadithService.searchHadiths(query, collectionName);
      setSearchResults(results);
      setError(null);
      return results;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearSearch = useCallback(() => {
    setSearchResults([]);
  }, []);

  const value = {
    collections,
    books,
    hadiths,
    searchResults,
    loading,
    error,
    currentCollection,
    currentBook,
    pagination,
    loadCollections,
    loadBooks,
    loadHadiths,
    searchHadiths,
    clearSearch,
    setCurrentBook,
    setPagination
  };

  return (
    <HadithContext.Provider value={value}>
      {children}
    </HadithContext.Provider>
  );
}