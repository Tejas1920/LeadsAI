import type { PayloadAction } from "@reduxjs/toolkit";
import { delay, put, takeLatest } from "redux-saga/effects";
import { incrementAsyncRequested, incrementAsyncSucceeded } from "./counterSlice";

function* handleIncrementAsync(action: PayloadAction<number>) {
  yield delay(1000);
  yield put(incrementAsyncSucceeded(action.payload));
}

export function* counterSaga() {
  yield takeLatest(incrementAsyncRequested.type, handleIncrementAsync);
}
