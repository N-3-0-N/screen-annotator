import { call, put, take, race, cancelled } from "redux-saga/effects";
import {
  startScreenShareRequest,
  startScreenShareSuccess,
  startScreenShareFailure,
  stopScreenShareRequest,
  stopScreenShareSuccess,
} from "../slices/screenSlice";

let activeStream = null;

async function getDisplayMedia() {
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: { cursor: "always" },
    audio: false,
  });
  activeStream = stream;
  return stream;
}

function stopStream() {
  if (activeStream) {
    activeStream.getTracks().forEach((t) => t.stop());
    activeStream = null;
  }
}

function* startScreenSaga() {
  try {
    const stream = yield call(getDisplayMedia);

    // Attach stream to window so ScreenView can pick it up
    window.__screenStream = stream;

    yield put(startScreenShareSuccess());

    // Listen for the native browser "stop sharing" button
    yield new Promise((resolve) => {
      stream
        .getVideoTracks()[0]
        .addEventListener("ended", resolve, { once: true });
    });

    // Stream ended natively
    yield put(stopScreenShareSuccess());
    window.__screenStream = null;
  } catch (err) {
    const message =
      err.name === "NotAllowedError"
        ? "Permission denied. Please allow screen sharing to continue."
        : err.name === "NotSupportedError"
          ? "Screen sharing is not supported in this browser."
          : err.message || "Failed to start screen sharing.";
    yield put(startScreenShareFailure(message));
  } finally {
    if (yield cancelled()) {
      stopStream();
    }
  }
}

function* stopScreenSaga() {
  stopStream();
  window.__screenStream = null;
  yield put(stopScreenShareSuccess());
}

export function* watchScreenShare() {
  while (true) {
    yield take(startScreenShareRequest.type);
    const { stop } = yield race({
      task: call(startScreenSaga),
      stop: take(stopScreenShareRequest.type),
    });
    if (stop) {
      yield call(stopScreenSaga);
    }
  }
}
