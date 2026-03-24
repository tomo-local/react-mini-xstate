import { useMachine } from './mini-xstate/useMachine';
import { fetchMachine } from './machines/fetchMachine';

export default function App() {
  const [state, send] = useMachine(fetchMachine);

  const handleFetch = async () => {
    send('FETCH');
    try {
      await new Promise<void>((resolve, reject) =>
        setTimeout(() => (Math.random() > 0.3 ? resolve() : reject()), 1500)
      );
      send('RESOLVE');
    } catch {
      send('REJECT');
    }
  };

  return (
    <div>
      <h1>mini-xstate demo</h1>
      <p>状態: <strong>{state}</strong></p>

      {state === 'idle' && (
        <button onClick={handleFetch}>データを取得</button>
      )}
      {state === 'loading' && (
        <p>読み込み中...</p>
      )}
      {state === 'success' && (
        <>
          <p>取得成功！</p>
          <button onClick={() => send('RESET')}>リセット</button>
        </>
      )}
      {state === 'error' && (
        <>
          <p>エラーが発生しました</p>
          <button onClick={() => send('RETRY')}>リトライ</button>
          <button onClick={() => send('RESET')}>リセット</button>
        </>
      )}
    </div>
  );
}
