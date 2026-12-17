import { useCallback, useEffect, useState, type DependencyList } from "react";

export type AsyncState<T> =
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; error: Error };

const sameDeps = (a: DependencyList, b: DependencyList) =>
  a.length === b.length && a.every((value, i) => Object.is(value, b[i]));

/**
 * Runs an async loader (a service call) and exposes loading / success / error
 * plus a `reload` for retry buttons. Re-runs, and resets to `loading`, when
 * `deps` change.
 */
export function useAsync<T>(loader: () => Promise<T>, deps: DependencyList) {
  const [state, setState] = useState<AsyncState<T>>({ status: "loading" });
  const [attempt, setAttempt] = useState(0);
  const [prevDeps, setPrevDeps] = useState(deps);

  // Deps changed: reset to loading during render (avoids a stale flash and a setState-in-effect).
  if (!sameDeps(prevDeps, deps)) {
    setPrevDeps(deps);
    setState({ status: "loading" });
  }

  useEffect(() => {
    let cancelled = false;
    loader().then(
      (data) => {
        if (!cancelled) setState({ status: "success", data });
      },
      (error: unknown) => {
        if (!cancelled)
          setState({
            status: "error",
            error: error instanceof Error ? error : new Error(String(error)),
          });
      },
    );
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  const reload = useCallback(() => {
    setState({ status: "loading" });
    setAttempt((n) => n + 1);
  }, []);

  return { ...state, reload } as AsyncState<T> & { reload: () => void };
}
