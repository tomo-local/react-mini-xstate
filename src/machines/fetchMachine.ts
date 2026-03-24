import { createMachine } from '../mini-xstate/machine';

export const fetchMachine = createMachine({
  initial: 'idle',
  states: {
    idle:    { on: { FETCH: 'loading' } },
    loading: { on: { RESOLVE: 'success', REJECT: 'error' } },
    success: { on: { RESET: 'idle' } },
    error:   { on: { RETRY: 'loading', RESET: 'idle' } },
  },
});
