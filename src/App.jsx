import { useState } from "react"


function App(){

  const [weight, setWeight] = useState("")
  const [height, setHeight] = useState("")
  const [bmi, setBmi] = useState("")

  function calculateBMI(){
    const h = height/100;
    const result = weight/(h*h);

    setBmi(result.toFixed(2))
  }

  return(

    <div
    style = {{textAlign:"center", marginTop:"50px"}}>
      <h1>BMI Calculator</h1>

      <input 
          type="number"
          placeholder="Enter weight in kg"
          value = {weight}
          onChange={(e)=>{setWeight(e.target.value)}} />

      <br />
      <br />

      <input 
          type="number"
          placeholder="Enter height in cm"
          value = {height}
          onChange={(e)=>{setHeight(e.target.value)}} />

      <br />
      <br />

      <button onClick={calculateBMI}>Calculate BMI</button>

      <br />
      <br />

      <h2>Your BMI:{bmi}</h2>
    </div>

  )
}

export default App