import { createSlice } from "@reduxjs/toolkit";

const annotationSlice = createSlice({
  name: "annotation",
  initialState: {
    isAnnotationMode: false,
    selectedTool: "pen", 
    strokeColor: "#ef4444",
    strokeWidth: 3,
    history: [], 
    redoStack: [], 
  },
  reducers: {
    toggleAnnotationMode(state) {
      state.isAnnotationMode = !state.isAnnotationMode;
    },
    setAnnotationMode(state, action) {
      state.isAnnotationMode = action.payload;
    },
    setTool(state, action) {
      state.selectedTool = action.payload;
    },
    setStrokeColor(state, action) {
      state.strokeColor = action.payload;
    },
    setStrokeWidth(state, action) {
      state.strokeWidth = action.payload;
    },
    pushHistory(state, action) {
      state.history.push(action.payload); 
      if (state.history.length > 30) state.history.shift(); 
      state.redoStack = []; 
    },
    undo(state) {
      if (state.history.length > 0) {
        const last = state.history.pop();
        state.redoStack.push(last);
      }
    },
    redo(state) {
      if (state.redoStack.length > 0) {
        const next = state.redoStack.pop();
        state.history.push(next);
      }
    },
    clearAllAnnotations(state) {
      state.history = [];
      state.redoStack = [];
    },
  },
});

export const {
  toggleAnnotationMode,
  setAnnotationMode,
  setTool,
  setStrokeColor,
  setStrokeWidth,
  pushHistory,
  undo,
  redo,
  clearAllAnnotations,
} = annotationSlice.actions;

export default annotationSlice.reducer;
