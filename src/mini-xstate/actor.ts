import { MachineConfig } from './machine';

type Listener = () => void;

export type Actor<S extends string, E extends string> = {
  getSnapshot: () => S;
  send: (event: E) => void;
  subscribe: (listener: Listener) => () => void;
};

export function createActor<S extends string, E extends string>(
  machine: MachineConfig<S, E>
): Actor<S, E> {
  let currentState: S = machine.initial;
  const listeners = new Set<Listener>();

  return {
    getSnapshot(): S {
      return currentState;
    },
    send(event: E): void {
      const nextState = machine.states[currentState].on?.[event];
      if (nextState === undefined) return;
      currentState = nextState as S;
      listeners.forEach((l) => l());
    },
    subscribe(listener: Listener): () => void {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
