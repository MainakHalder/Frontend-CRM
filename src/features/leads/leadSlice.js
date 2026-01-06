import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchLeads = createAsyncThunk("leads/fetchLeads", async () => {
  const response = await axios.get(
    "https://backend-crm-nine.vercel.app/V1/leads"
  );
  return response.data;
});

export const postLeads = createAsyncThunk(
  "leads/postLeads",
  async (newLead) => {
    console.log("in thunk", newLead);
    const response = await axios.post(
      "https://backend-crm-nine.vercel.app/V1/leads",
      newLead
    );
    return response?.data;
  }
);

export const updateLeads = createAsyncThunk(
  "leads/updateLeads",
  async ({ id, updatedLead }) => {
    const response = await axios.post(
      `https://backend-crm-nine.vercel.app/V1/leads/${id}`,
      updatedLead
    );
    return response?.data?.lead;
  }
);

export const deleteLeads = createAsyncThunk(
  "leads/deleteLeads",
  async (leadId) => {
    const response = await axios.delete(
      `https://backend-crm-nine.vercel.app/V1/leads/${leadId}`
    );
    return response.data;
  }
);

export const fetchComments = createAsyncThunk(
  "comments/fetchComments",
  async (leadId) => {
    console.log("leadId", leadId);
    const response = await axios.get(
      `https://backend-crm-nine.vercel.app/V1/leads/${leadId}/comments`
    );
    return response.data;
  }
);

export const addComments = createAsyncThunk(
  "comments/postComments",
  async ({ commentId, commentsToPost }) => {
    const response = await axios.post(
      `https://backend-crm-nine.vercel.app/V1/leads/${commentId}/comments`,
      commentsToPost
    );
    return response.data;
  }
);

export const updateComments = createAsyncThunk(
  "comments/updateComments",
  async ({ commentId, updatedComment }) => {
    console.log("redux", commentId, updateComments);
    const response = await axios.post(
      `https://backend-crm-nine.vercel.app/V1/comments/${commentId}`,
      updatedComment
    );
    console.log("api", response.data);
    return response.data;
  }
);

export const deleteComments = createAsyncThunk(
  "comments/deleteComments",
  async (commentId) => {
    const response = await axios.delete(
      `https://backend-crm-nine.vercel.app/V1/comments/${commentId}`
    );
    return response.data;
  }
);

export const leadSlice = createSlice({
  name: "lead",
  initialState: {
    status: "idle",
    leads: [],
    comments: [],
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchLeads.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(fetchLeads.fulfilled, (state, action) => {
      state.status = "success";
      state.leads = action.payload;
    });
    builder.addCase(fetchLeads.rejected, (state, action) => {
      state.error = `Error occured: ${action?.error?.message}`;
    });

    builder.addCase(postLeads.pending, (state) => {
      state.status = "loading";
    });

    builder.addCase(postLeads.fulfilled, (state, action) => {
      state.status = "success";
      state.leads.push(action.payload);
    });

    builder.addCase(postLeads.rejected, (state, action) => {
      state.status = `Error occured: ${action?.error}`;
    });

    builder.addCase(updateLeads.pending, (state) => {
      state.status = "loading";
    });

    builder.addCase(updateLeads.fulfilled, (state, action) => {
      state.status = "success";
      const leadId = state.leads.findIndex(
        ({ _id }) => _id == action.payload._id
      );
      state.leads[leadId] = action.payload;
    });

    builder.addCase(updateLeads.rejected, (state, action) => {
      state.error = `Error occcured: ${action?.error?.message}`;
    });

    builder.addCase(deleteLeads.pending, (state) => {
      state.status = "loading";
    });

    builder.addCase(deleteLeads.fulfilled, (state, action) => {
      state.status = "success";
      state.leads = state.leads.filter(
        (item) => item._id != action.payload.lead._id
      );
    });

    builder.addCase(deleteLeads.rejected, (state, action) => {
      state.status = `Error occured while deleting lead: ${action?.error?.message}`;
    });

    builder.addCase(fetchComments.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(fetchComments.fulfilled, (state, action) => {
      state.status = "success";
      state.comments = action.payload;
    });
    builder.addCase(fetchComments.rejected, (state, action) => {
      state.error = `Error occured: ${action?.error?.message}`;
    });
    builder.addCase(addComments.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(addComments.fulfilled, (state, action) => {
      state.status = "success";
      state.comments.push(action.payload);
    });
    builder.addCase(addComments.rejected, (state, action) => {
      state.error = `Error occured: ${action?.error?.message}`;
    });
    builder.addCase(updateComments.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(updateComments.fulfilled, (state, action) => {
      state.status = "success";
      console.log("in reducer", action.payload);
      const commentIndex = state.comments.findIndex(
        ({ _id }) => _id == action.payload._id
      );
      state.comments[commentIndex] = action.payload;
    });
    builder.addCase(updateComments.rejected, (state, action) => {
      console.log("in error reducer", action?.error);
      state.error = `Error occured: ${action?.error?.message}`;
    });
    builder.addCase(deleteComments.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(deleteComments.fulfilled, (state, action) => {
      state.status = "success";
      state.comments = state.comments.filter(
        (item) => item._id !== action.payload.comment._id
      );
    });
    builder.addCase(deleteComments.rejected, (state, action) => {
      state.error = `Error occured: ${action?.error?.message}`;
    });
  },
});

export default leadSlice;
