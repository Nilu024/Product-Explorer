import { createSlice } from '@reduxjs/toolkit';

const LS_KEY = 'pe_v2_favorites';

// Shape stored: { id: number, name: string }[]
function load() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persist(items) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(items));
  } catch { /* quota exceeded — silently continue */ }
}

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: {
    items: load(), // [{ id, name }]
  },
  reducers: {
    toggleFavorite(state, action) {
      // payload: { id: number, name: string }
      const { id, name } = action.payload;
      const idx = state.items.findIndex((f) => f.id === id);
      if (idx !== -1) {
        state.items.splice(idx, 1);
      } else {
        state.items.push({ id, name });
      }
      persist(state.items);
    },
    clearAllFavorites(state) {
      state.items = [];
      persist([]);
    },
  },
});

export const { toggleFavorite, clearAllFavorites } = favoritesSlice.actions;

// Selectors
export const selectFavoriteItems   = (state) => state.favorites.items;
export const selectFavoriteIds     = (state) => new Set(state.favorites.items.map((f) => f.id));
export const selectFavoriteCount   = (state) => state.favorites.items.length;
export const selectIsFavorite      = (id)    => (state) =>
  state.favorites.items.some((f) => f.id === id);

export default favoritesSlice.reducer;
