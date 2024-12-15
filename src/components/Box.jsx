import React from "react";

export default function Box({ children }) {
  return (
    <div className="box">
      <button className="btn-toggle">–</button>
      {children}
    </div>
  );
}
