import React from "react";

function Button(props) {
  const { children, variant = "bg-primary w-full text-white", type = "submit" } = props;

  return (
    <button
      className={`h-12 rounded-md text-sm cursor-pointer hover:scale-105 transition-transform duration-200 ${variant}`}
      type={type}
    >
      {children}
    </button>
  );
}

export default Button;
