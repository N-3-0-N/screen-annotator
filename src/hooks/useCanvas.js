import { useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { pushHistory, undo, redo } from "../store/slices/annotationSlice";
import { getScaledPoint, drawStroke } from "../utils/canvasUtils";

export default function useCanvas() {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const currentPts = useRef([]);
  const snapshotRef = useRef(null);
  const dispatch = useDispatch();

  const isAnnotationMode = useSelector((s) => s.annotation.isAnnotationMode);
  const selectedTool = useSelector((s) => s.annotation.selectedTool);
  const strokeColor = useSelector((s) => s.annotation.strokeColor);
  const strokeWidth = useSelector((s) => s.annotation.strokeWidth);
  const historyLength = useSelector((s) => s.annotation.history.length);
  const redoLength = useSelector((s) => s.annotation.redoStack.length);

  const saveSnapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    dispatch(pushHistory(canvas.toDataURL()));
  }, [dispatch]);

  const restoreFromDataURL = useCallback((dataURL) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!dataURL) return;
    const img = new Image();
    img.onload = () => ctx.drawImage(img, 0, 0);
    img.src = dataURL;
  }, []);

  const handleUndo = useCallback(() => {
    const state = window.__store?.getState().annotation;
    if (!state || state.history.length === 0) return;

    const history = state.history;
    // restore the snapshot BEFORE the last stroke (or blank if only 1 stroke)
    const restoreTo = history.length >= 2 ? history[history.length - 2] : null;

    dispatch(undo());
    restoreFromDataURL(restoreTo);
  }, [dispatch, restoreFromDataURL]);

  const handleRedo = useCallback(() => {
    const state = window.__store?.getState().annotation;
    if (!state || state.redoStack.length === 0) return;

    // top of redoStack is the stroke being re-applied
    const restoreTo = state.redoStack[state.redoStack.length - 1];
    dispatch(redo());
    restoreFromDataURL(restoreTo);
  }, [dispatch, restoreFromDataURL]);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);
    snapshotRef.current = null;
  }, []);

  const startDrawing = useCallback(
    (e) => {
      if (!isAnnotationMode) return;
      e.preventDefault();
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      snapshotRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);
      isDrawing.current = true;
      currentPts.current = [getScaledPoint(e, canvas)];
    },
    [isAnnotationMode],
  );

  const draw = useCallback(
    (e) => {
      if (!isDrawing.current || !isAnnotationMode) return;
      e.preventDefault();
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      currentPts.current.push(getScaledPoint(e, canvas));
      if (snapshotRef.current) {
        ctx.putImageData(snapshotRef.current, 0, 0);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
      drawStroke(
        ctx,
        currentPts.current,
        selectedTool,
        strokeColor,
        strokeWidth,
      );
    },
    [isAnnotationMode, selectedTool, strokeColor, strokeWidth],
  );

  const stopDrawing = useCallback(
    (e) => {
      if (!isDrawing.current) return;
      if (e) e.preventDefault();
      isDrawing.current = false;
      snapshotRef.current = null;
      if (currentPts.current.length > 1) saveSnapshot();
      currentPts.current = [];
    },
    [saveSnapshot],
  );

  window.__canvasActions = { handleUndo, handleRedo, clearCanvas };

  return {
    canvasRef,
    startDrawing,
    draw,
    stopDrawing,
    clearCanvas,
    handleUndo,
    handleRedo,
    canUndo: historyLength > 0,
    canRedo: redoLength > 0,
  };
}
