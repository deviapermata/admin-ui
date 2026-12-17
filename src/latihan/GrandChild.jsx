import React from "react";
import GreatGrandChild from "./GreatGrandChild";

function GrandChild() {
  return (
    <div className="p-10 bg-green-200">
      <GreatGrandChild />
    </div>
  );
}

export default GrandChild;