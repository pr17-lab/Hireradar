import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchJobicyJobs } from '../api/jobicyApi';

export const fetchJobs = createAsyncThunk('jobs/fetchJobs', async ({ industry, geo }) => {
  return await fetchJobicyJobs(industry, geo)
})

const jobsSlice = createSlice({
  name: 'jobs',
  initialState: {
    items: [],
    loading: false,
    error: ''
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchJobs.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(fetchJobs.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchJobs.rejected, (state) => {
        state.loading = false;
        state.error = 'Could not load jobs from Jobicy. Please try again.'
      })
  }
})

export default jobsSlice.reducer;