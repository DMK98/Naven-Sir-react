import { useState,useMemo } from "react";

const App = () => {
    const [count, setCount] = useState(1);
    const [name,setName]=useState("");
    const process = (n) => {
         console.log("from process");
        // for(let i=0;i<1000000;i++){
            
        // }
        return n * n;
    }
    // const res = process(count);
    const res=useMemo(()=>{
        return process(count);
    },[count])
    return (
        <>
            <h2> 9 Sep | Custom Hook | Part 1</h2>
            <p>count is {count}</p>
            <p>Resut is {res}</p>
            <button onClick={() => setCount(count + 1)}>Increase Count</button>
            <hr />
            Name : <input type="text" value={name} onChange={(e)=>setName(e.target.value)} />  <br />
            {name}
        </>
    );
};

export { App };