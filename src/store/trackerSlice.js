import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const TRACKER_STATUSES = ['Saved', 'Applied', 'Interview', 'Offer', 'Rejected']

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001/applications';
const fetchApplications = createAsyncThunk('tracker/fetchApplications', async () => {
  const res = await axios.get(API_URL);
  return res.data
})

const addApplication = createAsyncThunk('tracker/addApplication', async (newApp) => {
  const res = await axios.post(API_URL, newApp)
  return res.data;
})

const updateApplication = createAsyncThunk('tracker/updateApplication', async ({ id, changes }) => {
  const res = await axios.patch(`${API_URL}/${id}`, changes);
  return res.data;
});
const updateStatus = createAsyncThunk('tracker/updateStatus', async ({ id, status }) => {
  const res = await axios.patch(`${API_URL}/${id}`, { status })
  return res.data
})

const removeApplication = createAsyncThunk('tracker/removeApplication', async (id) => {
  await axios.delete(`${API_URL}/${id}`)
  return id
})

const trackerSlice = createSlice({
  name: 'tracker',
  initialState: {
    items: []
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchApplications.fulfilled, (state, action) => {
        state.items = action.payload;
      })
      .addCase(addApplication.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(updateApplication.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(updateStatus.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(removeApplication.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
      });
  }
})

export { TRACKER_STATUSES, fetchApplications, addApplication, updateApplication, updateStatus, removeApplication }
export default trackerSlice.reducer;