import { useSelector } from "react-redux"
const Show=()=>{
    const count=useSelector(state=>state.abc.count);
    return(
        <>
        <h3>Show data from global state</h3>
        <p>
            count : {count}
        </p>
        </>
    )
};
export default Show