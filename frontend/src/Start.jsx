import { useNavigate } from "react-router-dom";


function Start() {
  const nav = useNavigate()

  return (
    <>
    <h1>Encrypt and Decrypt Text...</h1>
    <button onClick={() => nav("/Encrypt")}>Encrypt</button>
    <button onClick={() => nav("/Decrypt")}>Decrypt</button>
    </>
  )
}

export default Start
