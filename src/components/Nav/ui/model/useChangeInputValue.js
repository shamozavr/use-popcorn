import { useState } from "react";

export function useChangeInputValue(onSearch) {
  const [value, setValue] = useState("");

  function changeHandler(evt) {
    setValue(evt.target.value);
    onSearch(evt.target.value);
  }

  return { value, changeHandler }
}