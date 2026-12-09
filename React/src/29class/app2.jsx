import { useState } from "react";
import ShowList from "./showList";
const App=()=>{
const [input, setInput]=useState("");
    return(
        <>
        <h1>App Component</h1>
        <input type="text" value={input} onChange={(e)=>{setInput(e.target.value)}} /> <br />
        <ShowList input={input}  />
        
        </>
    )
}

export{App}