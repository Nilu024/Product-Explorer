import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '../features/favorites/favoritesSlice';
import themeReducer     from '../features/theme/themeSlice';
import filtersReducer   from '../features/filters/filtersSlice';
import modalReducer     from '../features/modal/modalSlice';

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    theme:     themeReducer,
    filters:   filtersReducer,
    modal:     modalReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for non-serializable values (none currently)
        ignoredActions: [],
      },
    }),
});
