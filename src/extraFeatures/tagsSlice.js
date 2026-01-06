import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchTags = createAsyncThunk("tags/fetchTags", async () => {
  const response = await axios.get(
    "https://backend-crm-nine.vercel.app/V1/tags"
  );
  return response.data;
});

export const tagsSlice = createSlice({
  name: "tags",
  initialState: {
    status: "idle",
    tags: [],
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchTags.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(fetchTags.fulfilled, (state, action) => {
      state.status = "success";
      state.tags = action.payload;
    });
    builder.addCase(fetchTags.rejected, (state, action) => {
      state.status = `Error occured: ${action?.error}`;
    });
  },
});

export default tagsSlice;
