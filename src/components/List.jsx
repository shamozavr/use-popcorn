import React from "react";
import Movie from "./Movie";

export default function List({ className, children }) {
  return <ul className={`list ${className ? className : ""}`}>{children}</ul>;
}
