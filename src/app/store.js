import { configureStore } from "@reduxjs/toolkit";
import { leadSlice } from "../features/leads/leadSlice";
import { agentSlice } from "../features/agents/salesAgentSlice";
import tagsSlice from "../extraFeatures/tagsSlice";

export default configureStore({
  reducer: {
    leads: leadSlice.reducer,
    agents: agentSlice.reducer,
    tags: tagsSlice.reducer,
  },
});
