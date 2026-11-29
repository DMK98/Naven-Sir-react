const App=()=>{
    const handleClick=()=>{
        const fn=30;
        const sn=20;
        const res=fn+sn; 
        console.log("result IS :", res);
                
    }
    return(
        <>
        <h2>6 Sep | Type checking | UseState | UseRef | part 1 & 2</h2>
        <button onClick={handleClick}>Click me</button>
        
        </>
    )
}

export {App}