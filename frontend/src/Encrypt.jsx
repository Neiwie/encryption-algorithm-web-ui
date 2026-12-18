import { useNavigate } from "react-router-dom";
import { useState } from "react";


function Encrypt() {
  const [text, setText] = useState("")
  function encrypt(text){
    e.preventDefault();

  }

  const nav = useNavigate()

  return (
    <>
    <form onSubmit={(e) => encrypt(e)}>
    <label>
      <h1>Enrypt Text:</h1>
      <input
      type="Text"
      value={text}
      onChange={(e) => setText(e.target.value)}/>
    </label>
    <input type="submit"/>
    </form>
    </>
  )
}

export default Encrypt
