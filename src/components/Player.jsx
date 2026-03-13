import { useState, useRef } from "react";
export default function Player() {
  const [enteredPlayerName, setEnteredPlayerName] = useState(null);
  const enteredValue = useRef();

  function buttonClick() {
    setEnteredPlayerName(enteredValue.current.value);
    enteredValue.current.value = "";
  }
  return (
    <section id="player">
      <h2>Welcome {enteredPlayerName ?? "unknown entity"}</h2>
      <p>
        <input type="text" ref={enteredValue} />
        <button onClick={buttonClick}>Set Name</button>
      </p>
    </section>
  );
}
