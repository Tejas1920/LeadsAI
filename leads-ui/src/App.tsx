import "./App.css";
import { useAppDispatch, useAppSelector } from "./app/hooks";
import { increment, incrementBy, reset, incrementAsyncRequested } from "./features/counter/counterSlice";

function App() {
  const dispatch = useAppDispatch();
  const count = useAppSelector((state) => state.counter.value);
  const status = useAppSelector((state) => state.counter.status);

  return (
    <div className="min-h-screen flex flex-col gap-4 items-center justify-center bg-slate-900">
      <h1 className="text-3xl font-bold text-emerald-400">Count: {count}</h1>
      <div className="flex gap-2">
        <button
          className="px-4 py-2 rounded bg-emerald-500 text-slate-900 font-semibold"
          onClick={() => dispatch(increment())}
        >
          +1
        </button>
        <button
          className="px-4 py-2 rounded bg-emerald-500 text-slate-900 font-semibold"
          onClick={() => dispatch(incrementBy(5))}
        >
          +5
        </button>
        <button
          className="px-4 py-2 rounded bg-slate-600 text-white font-semibold"
          onClick={() => dispatch(reset())}
        >
          Reset
        </button>
        <button
          className="px-4 py-2 rounded bg-sky-500 text-slate-900 font-semibold disabled:opacity-50"
          disabled={status === "loading"}
          onClick={() => dispatch(incrementAsyncRequested(5))}
        >
          {status === "loading" ? "Loading..." : "+5 after 1s"}
        </button>
      </div>
    </div>
  );
}

export default App;
