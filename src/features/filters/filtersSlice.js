import { createSlice } from '@reduxjs/toolkit';

const filtersSlice = createSlice({
  name: 'filters',
  initialState: {
    searchQuery:        '',
    selectedCategories: [], // [] = All
    sortOption:         'default',
    currentPage:        1,
    sidebarOpen:        false, // mobile filter sheet
  },
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    toggleCategory(state, action) {
      const cat = action.payload;
      const idx = state.selectedCategories.indexOf(cat);
      if (idx !== -1) {
        state.selectedCategories.splice(idx, 1);
      } else {
        state.selectedCategories.push(cat);
      }
      state.currentPage = 1;
    },
    clearCategories(state) {
      state.selectedCategories = [];
      state.currentPage = 1;
    },
    setSortOption(state, action) {
      state.sortOption = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    closeSidebar(state) {
      state.sidebarOpen = false;
    },
    resetFilters(state) {
      state.searchQuery        = '';
      state.selectedCategories = [];
      state.sortOption         = 'default';
      state.currentPage        = 1;
    },
  },
});

export const {
  setSearchQuery,
  toggleCategory,
  clearCategories,
  setSortOption,
  setCurrentPage,
  toggleSidebar,
  closeSidebar,
  resetFilters,
} = filtersSlice.actions;

export const selectSearchQuery        = (s) => s.filters.searchQuery;
export const selectSelectedCategories = (s) => s.filters.selectedCategories;
export const selectSortOption         = (s) => s.filters.sortOption;
export const selectCurrentPage        = (s) => s.filters.currentPage;
export const selectSidebarOpen        = (s) => s.filters.sidebarOpen;

export default filtersSlice.reducer;
