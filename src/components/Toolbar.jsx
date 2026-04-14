import { useDispatch, useSelector } from "react-redux";
import {
  setTool,
  setStrokeColor,
  setStrokeWidth,
  toggleAnnotationMode,
  clearAllAnnotations,
} from "../store/slices/annotationSlice";
import {
  startScreenShareRequest,
  stopScreenShareRequest,
} from "../store/slices/screenSlice";
import {
  AnnotateIcon,
  ClearIcon,
  EraserIcon,
  ExportIcon,
  HighlighterIcon,
  PenIcon,
  RedoIcon,
  StartSharingIcon,
  StopSharingIcon,
  UndoIcon,
} from "../helpers/icons";

const COLORS = [
  "#ef4444",
  "#f97316",
  "#eab308",
  "#22c55e",
  "#3b82f6",
  "#a855f7",
  "#ffffff",
  "#000000",
];

const TOOLS = [
  {
    id: "pen",
    label: "Pen",
    shortcut: "P",
    icon: <PenIcon />,
  },
  {
    id: "highlighter",
    label: "Highlight",
    shortcut: "H",
    icon: <HighlighterIcon />,
  },
  {
    id: "eraser",
    label: "Eraser",
    shortcut: "E",
    icon: <EraserIcon />,
  },
];

export default function Toolbar() {
  const dispatch = useDispatch();
  const { isSharing, isLoading } = useSelector((s) => s.screen);
  const { isAnnotationMode, selectedTool, strokeColor, strokeWidth } =
    useSelector((s) => s.annotation);
  const canUndo = useSelector((s) => s.annotation.history.length > 0);
  const canRedo = useSelector((s) => s.annotation.redoStack.length > 0);

  const handleUndo = () => window.__canvasActions?.handleUndo();
  const handleRedo = () => window.__canvasActions?.handleRedo();
  const handleClear = () => {
    window.__canvasActions?.clearCanvas();
    dispatch(clearAllAnnotations());
  };

  const handleExport = () => {
    const canvas = document.querySelector(".annotation-canvas");
    const video = document.querySelector(".screen-view__video");
    if (!canvas || !video) return;
    const off = document.createElement("canvas");
    off.width = video.videoWidth;
    off.height = video.videoHeight;
    const ctx = off.getContext("2d");
    ctx.drawImage(video, 0, 0);
    ctx.drawImage(canvas, 0, 0, off.width, off.height);
    const link = document.createElement("a");
    link.download = `annotated-${Date.now()}.png`;
    link.href = off.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="toolbar">
      <div className="toolbar__section">
        <button
          className={`toolbar__btn toolbar__btn--primary${isSharing ? " toolbar__btn--danger" : ""}`}
          onClick={() =>
            isSharing
              ? dispatch(stopScreenShareRequest())
              : dispatch(startScreenShareRequest())
          }
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="toolbar__spinner" />
          ) : isSharing ? (
            <>
              <StopSharingIcon />
              Stop Sharing
            </>
          ) : (
            <>
              <StartSharingIcon />
              Start Sharing
            </>
          )}
        </button>
      </div>

      {isSharing && (
        <>
          <div className="toolbar__divider" />

          <div className="toolbar__section">
            <button
              className={`toolbar__btn toolbar__btn--toggle${isAnnotationMode ? " active" : ""}`}
              onClick={() => dispatch(toggleAnnotationMode())}
              title="Toggle Annotation (A)"
            >
              <AnnotateIcon />
              {isAnnotationMode ? "Annotating" : "Annotate"}
            </button>
          </div>

          {isAnnotationMode && (
            <>
              <div className="toolbar__divider" />

              <div className="toolbar__section toolbar__section--tools">
                {TOOLS.map((t) => (
                  <button
                    key={t.id}
                    className={`toolbar__tool${selectedTool === t.id ? " active" : ""}`}
                    onClick={() => dispatch(setTool(t.id))}
                    title={`${t.label} (${t.shortcut})`}
                  >
                    {t.icon}
                    <span>{t.label}</span>
                  </button>
                ))}
              </div>

              <div className="toolbar__divider" />

              <div className="toolbar__section toolbar__section--colors">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    className={`toolbar__color${strokeColor === c ? " active" : ""}`}
                    style={{ "--swatch": c }}
                    onClick={() => dispatch(setStrokeColor(c))}
                    aria-label={`Color ${c}`}
                  />
                ))}
                <input
                  type="color"
                  className="toolbar__color-input"
                  value={strokeColor}
                  onChange={(e) => dispatch(setStrokeColor(e.target.value))}
                  title="Custom color"
                />
              </div>

              <div className="toolbar__divider" />

              <div className="toolbar__section toolbar__section--width">
                <label className="toolbar__label">Size</label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={strokeWidth}
                  onChange={(e) =>
                    dispatch(setStrokeWidth(Number(e.target.value)))
                  }
                  className="toolbar__slider"
                />
                <span className="toolbar__label">{strokeWidth}px</span>
              </div>

              <div className="toolbar__divider" />

              <div className="toolbar__section toolbar__section--actions">
                <button
                  className="toolbar__btn"
                  onClick={handleUndo}
                  disabled={!canUndo}
                  title="Undo (Ctrl+Z)"
                >
                  <UndoIcon />
                  Undo
                </button>
                <button
                  className="toolbar__btn"
                  onClick={handleRedo}
                  disabled={!canRedo}
                  title="Redo (Ctrl+Y)"
                >
                  <RedoIcon />
                  Redo
                </button>
                <button
                  className="toolbar__btn toolbar__btn--danger-ghost"
                  onClick={handleClear}
                  title="Clear All (Ctrl+Shift+X)"
                >
                  <ClearIcon />
                  Clear
                </button>
                <button
                  className="toolbar__btn"
                  onClick={handleExport}
                  title="Export as PNG"
                >
                  <ExportIcon />
                  Export
                </button>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
