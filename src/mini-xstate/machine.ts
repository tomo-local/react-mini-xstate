type StateConfig<E extends string> = {
  on?: Partial<Record<E, string>>;
};

export type MachineConfig<S extends string, E extends string> = {
  initial: NoInfer<S>;
  states: Record<S, StateConfig<E>>;
};

export function createMachine<S extends string, E extends string>(
  config: MachineConfig<S, E>
): MachineConfig<S, E> {
  return config;
}
