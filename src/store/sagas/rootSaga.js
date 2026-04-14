import { all } from "redux-saga/effects";
import { watchScreenShare } from "./screenSaga";

export default function* rootSaga() {
  yield all([watchScreenShare()]);
}
