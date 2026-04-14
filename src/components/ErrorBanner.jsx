import { useDispatch, useSelector } from "react-redux";
import { clearError } from "../store/slices/screenSlice";

export default function ErrorBanner() {
  const { error } = useSelector((s) => s.screen);
  const dispatch = useDispatch();
  if (!error) return null;
  return (
    <div className="error-banner" role="alert">
      <span>{error}</span>
      <button onClick={() => dispatch(clearError())} aria-label="Dismiss error">
        ✕
      </button>
    </div>
  );
}
