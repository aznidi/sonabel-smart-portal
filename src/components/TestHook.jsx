import { useEffect, useState } from "react";

function TestHook() {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    document.title = `Counter is ${counter}`;
  }, [counter]);

  return (
    <div>
      <p>Counter : {counter}</p>
      <button onClick={() => setCounter((prev) => prev + 1)}>+1</button>
    </div>
  );
}

export default TestHook;
