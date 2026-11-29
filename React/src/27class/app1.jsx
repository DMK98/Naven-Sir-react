import { useState } from "react"

const App = () => {
    const [no, setNo] = useState(2000)
    const handleClick = () => {
        // setNo(no+10)
        // setNo(no+20)
        // setNo(no+30)
        // setNo((n)=>{
        //     return n+10;
        // })
        setNo(n=>n+10);
        setNo(n=>n+20);
        setNo(n=>n+30);
    }
    console.log("before return :", no);
    
    return (
        <>
            <h2>6 Sep | Type checking | UseState | UseRef | part 1 & 2</h2>
            <p>App component</p>
            <p>No is : {no}</p>
            <button onClick={handleClick}>Click me</button>
        </>
    )
}

export { App }