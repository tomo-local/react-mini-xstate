import { useState, useSyncExternalStore } from 'react';
import { MachineConfig } from './machine';
import { createActor } from './actor';

export function useMachine<S extends string, E extends string>(
  machine: MachineConfig<S, E>
): [S, (event: E) => void] {
  const [actor] = useState(() => createActor(machine));

  const state = useSyncExternalStore(
    actor.subscribe,
    actor.getSnapshot,
  );

  return [state, actor.send];
}
