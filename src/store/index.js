import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import screenReducer from "./slices/screenSlice";
import annotationReducer from "./slices/annotationSlice";
import rootSaga from "./sagas/rootSaga";

const sagaMiddleware = createSagaMiddleware();

const store = configureStore({
  reducer: {
    screen: screenReducer,
    annotation: annotationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false, serializableCheck: false }).concat(
      sagaMiddleware,
    ),
});

sagaMiddleware.run(rootSaga);

// Exposed for direct state reads inside hooks to avoids re-render.
window.__store = store;

export default store;
