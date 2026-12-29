import React from "react"
const Demo:React.FC<{roll:number,name:string}> = (props) => {
    return (
        <>
            <h2>Demo Component</h2>
            <p>some text from demo component</p>
            <p>Roll:{props.roll}</p>
            <p>NAME:{props.name}</p>
        </>
    )
}
export default Demo