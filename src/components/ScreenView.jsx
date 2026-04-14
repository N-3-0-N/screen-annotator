import { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import AnnotationCanvas from "./AnnotationCanvas";
import { ScreenShareIcon } from "../helpers/icons";

export default function ScreenView() {
  const { isSharing } = useSelector((s) => s.screen);
  const videoRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (isSharing && videoRef.current && window.__screenStream) {
      videoRef.current.srcObject = window.__screenStream;
    }
    if (!isSharing && videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, [isSharing]);

  if (!isSharing) {
    return (
      <div className="screen-view screen-view--empty">
        <div className="screen-view__placeholder">
          <ScreenShareIcon />
          <p>No screen is being shared</p>
          <span>Click "Start Sharing" to begin</span>
        </div>
      </div>
    );
  }

  return (
    <div className="screen-view screen-view--active" ref={containerRef}>
      <video
        ref={videoRef}
        className="screen-view__video"
        autoPlay
        playsInline
        muted
      />
      <AnnotationCanvas containerRef={containerRef} />
    </div>
  );
}
