import { useBoundStore, reset } from "./hooks/counter";

type setName = (arg0: string) => void;
const App = () => {
  const user = useBoundStore((state) => state.name);
  const counts = useBoundStore((state) => state.counts);
  const inc = useBoundStore((state) => state.incrementCounts);
  const dec = useBoundStore((state) => state.decrementCounts);
  const setName: setName = (name) => {
    useBoundStore.setState({ name: name });
  };
  return (
    <>
      <div>
        {user}'s remaining counts = {counts}
      </div>
      <input value={user} onChange={(e) => setName(e.currentTarget.value)} />
      <button onClick={inc}>+</button>
      <button onClick={dec}>-</button>
      <button onClick={reset}>reset</button>
    </>
  );
};
export default App;
