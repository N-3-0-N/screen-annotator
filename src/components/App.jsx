import Toolbar from "./Toolbar";
import ScreenView from "./ScreenView";
import ErrorBanner from "./ErrorBanner";
import "../styles/main.scss";
import { ScreenAnnotaterIcon } from "../helpers/icons";

export default function App() {
  return (
    <div className="app">
      <header className="app__header">
        <div className="app__logo">
          <ScreenAnnotaterIcon />
          <span>Screen Annotator</span>
        </div>
        <p className="app__subtitle">
          Share your screen · Annotate in real time
        </p>
      </header>
      <ErrorBanner />
      <main className="app__main">
        <Toolbar />
        <ScreenView />
      </main>
      <footer className="app__footer">
        <span>
          Press <kbd>A</kbd> to toggle annotation · <kbd>P</kbd> Pen ·{" "}
          <kbd>H</kbd> Highlight · <kbd>E</kbd> Eraser · <kbd>Ctrl+Z</kbd> Undo
        </span>
      </footer>
    </div>
  );
}
