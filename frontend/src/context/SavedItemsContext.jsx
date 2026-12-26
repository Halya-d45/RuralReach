import { createContext, useContext } from 'react';
import useSavedItems from '../hooks/useSavedItems';

const SavedItemsContext = createContext(null);

export function SavedItemsProvider({ children }) {
  const savedState = useSavedItems();
  return <SavedItemsContext.Provider value={savedState}>{children}</SavedItemsContext.Provider>;
}

export function useSaved() {
  const ctx = useContext(SavedItemsContext);
  if (!ctx) {
    throw new Error('useSaved must be used within a SavedItemsProvider');
  }
  return ctx;
}

