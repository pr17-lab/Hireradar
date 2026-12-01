import { configureStore } from '@reduxjs/toolkit';
import jobsReducer from './jobSlice'
import trackerReducer from './trackerSlice';

export const store = configureStore({
  reducer: {
    jobs: jobsReducer,
    tracker: trackerReducer
  }
})