import { createSlice } from '@reduxjs/toolkit';

const LS_KEY = 'pe_v2_theme';

function detectInitialTheme() {
  try {
    const stored = localStorage.getItem(LS_KEY);
    if (stored) return stored === 'dark';
  } catch { /* ignore */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function applyTheme(isDark) {
  document.documentElement.classList.toggle('dark', isDark);
  try { localStorage.setItem(LS_KEY, isDark ? 'dark' : 'light'); } catch { /* ignore */ }
}

const isDark = detectInitialTheme();
applyTheme(isDark); // apply immediately before first render

const themeSlice = createSlice({
  name: 'theme',
  initialState: { isDark },
  reducers: {
    toggleTheme(state) {
      state.isDark = !state.isDark;
      applyTheme(state.isDark);
    },
    setTheme(state, action) {
      state.isDark = action.payload === 'dark';
      applyTheme(state.isDark);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export const selectIsDark = (state) => state.theme.isDark;
export default themeSlice.reducer;
