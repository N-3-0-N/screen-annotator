import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toggleAnnotationMode, setTool } from "../store/slices/annotationSlice";

export default function useKeyboardShortcuts({ onUndo, onRedo, onClear }) {
  const dispatch = useDispatch();

  useEffect(() => {
    const handler = (e) => {
      // Toggle annotation mode: A
      if (e.key === "a" || e.key === "A") {
        if (e.target.tagName === "INPUT") return;
        dispatch(toggleAnnotationMode());
      }
      // Undo: Ctrl+Z
      if (e.ctrlKey && e.key === "z") {
        e.preventDefault();
        onUndo?.();
      }
      // Redo: Ctrl+Y or Ctrl+Shift+Z
      if (
        (e.ctrlKey && e.key === "y") ||
        (e.ctrlKey && e.shiftKey && e.key === "z")
      ) {
        e.preventDefault();
        onRedo?.();
      }
      // Clear: Ctrl+Shift+X
      if (e.ctrlKey && e.shiftKey && e.key === "X") {
        onClear?.();
      }
      // Tool shortcuts
      if (e.key === "p") dispatch(setTool("pen"));
      if (e.key === "h") dispatch(setTool("highlighter"));
      if (e.key === "e") dispatch(setTool("eraser"));
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [dispatch, onUndo, onRedo, onClear]);
}
