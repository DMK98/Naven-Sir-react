import { useSelector, useDispatch } from "react-redux";
import { incByVal } from "./demoSlice";
import { useState } from "react";
const Show = () => {
    const count = useSelector(state => state.abc.count);
    const dispatch = useDispatch();
    const[no,setNo]=useState(50)

    return (
        <>
            <h3>Show data from global state</h3>
            <p>
                count : {count} <br />
                <button onClick={() => dispatch(incByVal(no))}> Increase by {no}</button>
            </p>
        </>
    )
};
export default Show