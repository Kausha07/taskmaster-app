import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'light',
  language: 'en',
  notifications: true,
  biometricEnabled: false,
  onboardingCompleted: false,
  lastSyncTime: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    setLanguage: (state, action) => {
      state.language = action.payload;
    },
    toggleNotifications: (state) => {
      state.notifications = !state.notifications;
    },
    setBiometric: (state, action) => {
      state.biometricEnabled = action.payload;
    },
    completeOnboarding: (state) => {
      state.onboardingCompleted = true;
    },
    updateSyncTime: (state) => {
      state.lastSyncTime = new Date().toISOString();
    },
  },
});

export const {
  setTheme,
  setLanguage,
  toggleNotifications,
  setBiometric,
  completeOnboarding,
  updateSyncTime,
} = uiSlice.actions;

export default uiSlice.reducer;