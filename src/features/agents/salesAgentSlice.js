import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchAgents = createAsyncThunk("agents/fetchAgents", async () => {
  const response = await axios.get(
    "https://backend-crm-nine.vercel.app/V1/agents"
  );
  return response.data;
});

export const agentSlice = createSlice({
  name: "agent",
  initialState: {
    status: "idle",
    agents: [],
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchAgents.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(fetchAgents.fulfilled, (state, action) => {
      state.status = "success";
      state.agents = action.payload;
    });
    builder.addCase(fetchAgents.rejected, (state, action) => {
      state.error = `Error occured: ${action?.error?.message}`;
    });
  },
});

export default agentSlice;
