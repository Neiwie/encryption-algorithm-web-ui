import { useState } from 'react'
import { useNavigate } from "react-router-dom";

const API = "http://localhost:8000";

function Decrypt() {
  const [text, setText] = useState("")
  const [result, setResult] = useState("");
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const nav = useNavigate()
  
  async function decrypt(d){
    d.preventDefault();
    setError("");
    setResult("");

    try{
      const backend = await fetch(`${API}/decrypt`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ key, text }),
      });
      const data = await backend.json();

      if (!backend.ok){
        setError(data.detail || "Error");
        return;
      }
      setResult(data.decrypted);
    } catch {
      setError("Cannot connect to backend");
    }

  }

  return (
    <>
    <h1>Encrypt and Decrypt Text...</h1>
    <button onClick={() => nav("/Encrypt")}>Encrypt</button>
    <button onClick={() => nav("/Decrypt")}>Decrypt</button>
    <form onSubmit={(d) => decrypt(d)}>
    <label>
      <h1>Decrypt Text:</h1>
      <input
      type="text"
      value={text}
      onChange={(d) => setText(d.target.value)}/>
      <input
      type="text"
      value={key}
      onChange={(d) => setKey(d.target.value)}/>
    </label>
    <input type="submit"/>
    </form>

    {error && <p style={{ color: "red" }}>{error}</p>}
    {result && (
        <>
          <h3>Encrypted message</h3>
          <pre style={{ whiteSpace: "pre-wrap", wordBreak: "break-all" }}>{result}</pre>
        </>
      )}

    </>
  )
}

export default Decrypt