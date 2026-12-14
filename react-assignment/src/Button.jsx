import { useState } from "react";

function Button() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Click Me ({count})
    </button>
  );
}

export default Button;