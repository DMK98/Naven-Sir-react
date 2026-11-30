import { useState,useMemo } from "react";

const App = () => {
    const[input,setInput]=useState("");
    const[arr, setArr]=useState([])
    const handleChange=(e)=>{
        setInput(e.target.value);
        const list=[];

        for (let i = 0; i < 20000; i++) {
            list.push(e.target.value +" "+i)
            console.log(list);            
        }
        setArr(list);
    }
    return (
        <>
            <h2> 9 Sep | Custom Hook | Part 1</h2>
            <input type="text" value={input} onChange={handleChange} />
             
            {
                arr.map((ar,i)=>{
                    return(
                        <div key={i}>
                            {ar} <br />
                        </div>
                    )
                })
            }  
        </>
    );
};

export { App };