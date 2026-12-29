import { useState } from "react";
import Demo from "./demo";
import Test from "./test";
const App = () => {
  const[data,setData]=useState<number|string>(9000);
  const handleClick=()=>{
    // setData(5000);
    setData("manihs");
  }
  return(
    <>
    <h3>1st App component with TSX </h3>
    <p>some text for app goes here</p>
    {data} <br />
    <button onClick={handleClick}>click me</button>
    <hr />
    <Demo roll={21} name="kunal"/>
    <hr/>
    <Test drinks={["slice", "drink","pepsi","lassi"]}/>
    </>
  );

}

export default App;