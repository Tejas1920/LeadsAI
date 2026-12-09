import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface CounterState {
  value: number;
  status: "idle" | "loading";
}

const initialState: CounterState = {
  value: 0,
  status: "idle",
};

const counterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    increment(state) {
      state.value += 1;
    },
    incrementBy(state, action: PayloadAction<number>) {
      state.value += action.payload;
    },
    reset(state) {
      state.value = 0;
    },
    incrementAsyncRequested(state, _action: PayloadAction<number>) {
      state.status = "loading";
    },
    incrementAsyncSucceeded(state, action: PayloadAction<number>) {
      state.status = "idle";
      state.value += action.payload;
    },
  },
});

export const { increment, incrementBy, reset, incrementAsyncRequested, incrementAsyncSucceeded } = counterSlice.actions;
export default counterSlice.reducer;
