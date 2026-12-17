import './App.css';
import Encrypt from "./Encrypt";
import Decrypt from "./Decrypt";
import Start from './Start';
import {Route, Routes} from "react-router-dom";

function App(){
  return(
    <>
    <main className="main">
      <Routes>
        <Route path="/" element={<Start />}></Route>
        <Route path="/Encrypt" element={<Encrypt />}></Route>
        <Route path="/Decrypt" element={<Decrypt />}></Route>
      </Routes>

    </main>
    </>
  )

}


export default App
