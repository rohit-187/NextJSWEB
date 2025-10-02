"use client";
import React, { useState } from "react";

function Counter() {
  //Initialize current number (starting at 0)
  const [count, setCount] = useState(0);

  return (
    <div>
        {/*Show the current counter */}
      <h1>Count: {count}</h1>

      {/*Increase the counter or decrease the counter after pressing the button*/}
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}

export default Counter;