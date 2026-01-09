declare module 'zustand' {
  export function create<T>(stateCreator: (set: (p: Partial<T> | ((s: T) => Partial<T>)) => void, get?: () => T) => T): {
    <U>(selector: (state: T) => U): U;
    (): T;
  };
}
