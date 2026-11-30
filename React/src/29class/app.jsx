import { useState } from "react";
const App=()=>{
const [input, setInput]=useState("");
    return(
        <>
        <h1>App Component</h1>
        <input type="text" value={input} onChange={(e)=>{setInput(e.target.value)}} />
        {input}
        </>
    )
}

export{App}