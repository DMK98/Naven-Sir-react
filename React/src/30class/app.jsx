import { useSelector,useDispatch } from "react-redux";
import {inc,dec} from "./demoSlice";
import Show from "./show";
const App=()=>{
const {count}=useSelector((state)=>{return state.abc});
const dispatch=useDispatch();

// console.log(data);

    return(
        <>
        <h2>16 Sep | Redux | Part 1 & 2</h2>
        count is {count} <br />
        <button onClick={()=>{dispatch(inc())}}>increase</button>
        <button onClick={()=>{dispatch(dec())}}>Decrease</button>
        <hr /><hr />
        <Show/>
        </>
    )
};

export {App}