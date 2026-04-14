import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearAllAnnotations } from "../store/slices/annotationSlice";
import useCanvas from "../hooks/useCanvas";
import useKeyboardShortcuts from "../hooks/useKeyboardShortcuts";

export default function AnnotationCanvas({ containerRef }) {
  const { isAnnotationMode } = useSelector((s) => s.annotation);
  const dispatch = useDispatch();

  const {
    canvasRef,
    startDrawing,
    draw,
    stopDrawing,
    clearCanvas,
    handleUndo,
    handleRedo,
  } = useCanvas();

  const handleClear = () => {
    clearCanvas();
    dispatch(clearAllAnnotations());
  };

  useKeyboardShortcuts({
    onUndo: handleUndo,
    onRedo: handleRedo,
    onClear: handleClear,
  });

  useEffect(() => {
    const container = containerRef?.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ro = new ResizeObserver(() => {
      const { width, height } = container.getBoundingClientRect();
      const temp = document.createElement("canvas");
      temp.width = canvas.width;
      temp.height = canvas.height;
      temp.getContext("2d").drawImage(canvas, 0, 0);
      canvas.width = width;
      canvas.height = height;
      canvas.getContext("2d").drawImage(temp, 0, 0);
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, [containerRef, canvasRef]);

  return (
    <canvas
      ref={canvasRef}
      className={`annotation-canvas${isAnnotationMode ? " active" : ""}`}
      style={{ pointerEvents: isAnnotationMode ? "all" : "none" }}
      onMouseDown={startDrawing}
      onMouseMove={draw}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
      onTouchStart={startDrawing}
      onTouchMove={draw}
      onTouchEnd={stopDrawing}
    />
  );
}
