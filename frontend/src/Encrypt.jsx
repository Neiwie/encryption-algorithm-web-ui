import { useNavigate } from "react-router-dom";
import { useState } from "react";

const API = "http://localhost:8000";

function Encrypt() {
  const [text, setText] = useState("")
  const [result, setResult] = useState("");
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate()
  
  async function encrypt(e){
    e.preventDefault();
    setError("");
    setResult("");
    setKey("");

    try{
      const backend = await fetch(`${API}/encrypt`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ text }),
      });
      const data = await backend.json();

      if (!backend.ok){
        setError(data.detail || "Error");
        return;
      }
      setResult(data.encrypted);
      setKey(data.key);
    } catch {
      setError("Cannot connect to backend");
    }

  }

  return (
    <>
    <h1>Encrypt and Decrypt Text...</h1>
    <button onClick={() => nav("/Encrypt")}>Encrypt</button>
    <button onClick={() => nav("/Decrypt")}>Decrypt</button>
    <form onSubmit={(e) => encrypt(e)}>
    <label>
      <h1>Enrypt Text:</h1>
      <input
      type="text"
      value={text}
      onChange={(e) => setText(e.target.value)}/>
    </label>
    <input type="submit"/>
    </form>

    {error && <p style={{ color: "red" }}>{error}</p>}
    {result && (
        <>
          <h3>Encrypted message</h3>
          <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-all" }}>{result}</pre>
          <h3>Key</h3>
          <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-all" }}>{key}</pre>
        </>
      )}

    </>
  )
}

export default Encrypt
