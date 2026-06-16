import { useState } from "react";

function Attendance() {

  const [p,setP] = useState("");
  const [t,setT] = useState("");
  const [result,setResult] = useState("");

  const calc = () => {
    let percent = (p/t)*100;
    setResult(percent.toFixed(2));
  };

  return (
    <div className="container">

      <div className="card">

        <h2>Attendance Calculator</h2>

        <input placeholder="Present" onChange={(e)=>setP(e.target.value)} />
        <input placeholder="Total" onChange={(e)=>setT(e.target.value)} />

        <button className="btn" onClick={calc}>
          Calculate
        </button>

        <h3>{result}%</h3>

      </div>

    </div>
  );
}

export default Attendance;