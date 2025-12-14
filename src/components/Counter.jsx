import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button
        onClick={() =>
          count > 0 ? setCount(count - 1) : setCount(0)
        }
      >
        -
      </button>

      <span>{count}</span>

      <button onClick={() => setCount(count + 1)}>+</button>
    </>
  );
}
