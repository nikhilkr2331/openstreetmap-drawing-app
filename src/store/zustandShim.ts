export function create<T extends Record<string, unknown>>(stateCreator: (set: (p: Partial<T> | ((s: T) => Partial<T>)) => void, get?: () => T) => T) {
  // Create a simple in-memory store object
  const store = {} as T;

  // minimal set function that can accept partial or function
  const set = (partial: Partial<T> | ((s: T) => Partial<T>)) => {
    const patch = typeof partial === 'function' ? (partial as unknown as (s: T) => Partial<T>)(store) : partial;
    Object.assign(store as Record<string, unknown>, patch as Partial<T>);
  };

  // initialize
  const initial = stateCreator(set, () => store);
  Object.assign(store as Record<string, unknown>, initial as Partial<T>);

  // return a selector hook-like function for compile/runtime
  function useStore<U>(selector?: (s: T) => U): U | T {
    if (selector) return selector(store);
    return store;
  }

  return useStore as unknown as (<U>(selector: (s: T) => U) => U) & (() => T);
}
