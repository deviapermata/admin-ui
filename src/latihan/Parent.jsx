import React, { useContext } from "react";
import Child from "./Child";
import { CounterContext } from "../context/counterContext";

function Parent() {
  const { count } = useContext(CounterContext);

  return (
    <div className="p-10 bg-gray-200 text-2xl">
      Parent, count : {count}
      <Child />
    </div>
  );
}

export default Parent;