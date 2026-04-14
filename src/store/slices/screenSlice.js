import { createSlice } from "@reduxjs/toolkit";

const screenSlice = createSlice({
  name: "screen",
  initialState: {
    isSharing: false,
    isLoading: false,
    error: null,
    streamActive: false,
  },
  reducers: {
    startScreenShareRequest(state) {
      state.isLoading = true;
      state.error = null;
    },
    startScreenShareSuccess(state) {
      state.isSharing = true;
      state.isLoading = false;
      state.streamActive = true;
      state.error = null;
    },
    startScreenShareFailure(state, action) {
      state.isLoading = false;
      state.error = action.payload;
      state.isSharing = false;
    },
    stopScreenShareRequest(state) {
      state.isLoading = true;
    },
    stopScreenShareSuccess(state) {
      state.isSharing = false;
      state.isLoading = false;
      state.streamActive = false;
      state.error = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const {
  startScreenShareRequest,
  startScreenShareSuccess,
  startScreenShareFailure,
  stopScreenShareRequest,
  stopScreenShareSuccess,
  clearError,
} = screenSlice.actions;

export default screenSlice.reducer;
