
import { useState } from 'react'
import './App.css'

function App() {
 const [height,setHeight]=useState("");
 const [weight,setWeight]=useState("");
 const [bmi,setBmi]=useState(null);
 const [bmiStatus,setBmiStatus]=useState("");
 const [errorMsg,setErrorMsg]=useState("");


 function clearAll(){
   setWeight("")
  setHeight("")
  setBmi(null);
    setBmiStatus("");
    setErrorMsg("");
 }

 const calculateBMI=()=>{

  const isValidHeight=/^\d+$/.test(height);
  const isValidWeight=/^\d+$/.test(weight);

  if(isValidHeight&& isValidWeight){
    const heigthInMeters=height/100;
    const bmiValue=weight/(heigthInMeters*heigthInMeters);
    setBmi(bmiValue.toFixed(2));
    if(bmiValue<18.5){
      setBmiStatus("under Weight")
    }
    else if(bmiValue >=18.5 && bmiValue<24.9){
      setBmiStatus("Normal Weight");
    }
    else if(bmiValue >=25 && bmiValue < 29.9){
      setBmiStatus("OverWeight");
    }else{
      setBmiStatus("Obese");
    }
    setErrorMsg("")
  }else{
    setBmi(null);
    setBmiStatus("");
    setErrorMsg("Please enter valid numeric values fore height and weight");
  }
 }
  return (
    <>
      <div className="bmi-calculator">
        <div className="box"></div>
        <div className="data">
          <h1>BMI Calculator</h1>

      {errorMsg && <p className="error">{errorMsg}</p>}

          <div className="input-container">
            <label htmlFor="height" >Height(cm)</label>
            <input type="text" id='height' value={height} onChange={(e)=>setHeight(e.target.value)} />
          </div>

          <div className="input-container">
            <label htmlFor="weight" >Weight(cm)</label>
            <input type="text" id='weight' value={weight}  onChange={(e)=>setWeight(e.target.value)}/>
          </div>
          <button onClick={calculateBMI}>Calculate BMI</button>
          <button onClick={clearAll} className='btn'>Clear All</button>
         {bmi !== null &&(
           <div className="result">
            <p>Your BMi:{bmi}</p>
            <p>Status:{bmiStatus}</p>
          </div>
         )}
        </div>
      </div>
    </>
  )
}

export default App
