import { useState } from "react"

const App = () => {
    const [no, setNo] = useState(parseInt(Math.random()*5000));
    const handleClick = () => {
            setNo((parseInt(Math.random()*5000)));
    }
    console.log("before return :", no);
    
    return (
        <>
            <h2>6 Sep | Type checking | UseState | UseRef | part 1 & 2</h2>
            <p>App component</p>
            <p>Random No is : {no}</p>
            <button onClick={handleClick}>generate random no</button>
        </>
    )
}

export { App }