import {useState, useEffect, useRef } from "react"

const App = () => {
    const [no, setNo] = useState(parseInt(Math.random()*5000));
    const count=useRef(1);

    useEffect(()=>{
        console.log("I am here", count.current);
        count.current=count.current+1;
        
    },)

    const handleClick = () => {
            setNo((parseInt(Math.random()*5000)));
    }


    console.log("before return :", no);
    console.log("-----------------------------------------");
    
    return (
        <>
            <h2>6 Sep | Type checking | UseState | UseRef | part 1 & 2</h2>
            <p>App component</p>
            <p>Random No is : {no}</p>
            <p>Total rendered time : {count.current} times</p>
            <button onClick={handleClick}>generate random no</button>
        </>
    )
}

export { App }