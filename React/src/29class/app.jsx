import { useState,useCallback } from "react";
const fc=new Set();
const App = () => {

    const [count, setCount] = useState(0);
    const [anotherCount, setAnotherCount] = useState(2000);
    const handleInc=useCallback(()=>{
            setCount(count+1);
    },[count]);


    // const handleInc = () => {
    //     setCount(count + 1);
    // }
    const handleDec=useCallback(()=>{
            setCount(count+1);
    },[count]);

    // const handleDec = () => {
    //     setCount(count - 1)
    // }
  const handleAnotherCount=useCallback(()=>{
            setCount(anotherCount+1);
    },[anotherCount]);

    // const handleAnotherCount=()=>{
    //     setAnotherCount(anotherCount+1);
    // }
    fc.add(handleInc)
    fc.add(handleDec)
    fc.add(handleAnotherCount)
    console.log(fc);
    
    return (
        <>
            <h1>App Component</h1>
            Count is{count} <br />
            <button onClick={handleInc}>increase</button>
            <button onClick={handleDec}>decrease</button>
            <hr />
            <button onClick={handleAnotherCount}>{anotherCount}</button>


        </>
    )
}

export { App }