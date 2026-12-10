import { useSelector, useDispatch } from "react-redux";
import { incByVal } from "./demoSlice";
import { useState } from "react";
import "./style.css"
const Show = () => {
    const count = useSelector(state => state.abc.count);
    const users = useSelector(state => state.xyz.users)
    const dispatch = useDispatch();
    const [no, setNo] = useState(50)

    return (
        <>
            <h3>Show data from global state</h3>
            <p>
                count : {count} <br />
                <button onClick={() => dispatch(incByVal(no))}> Increase by {no}</button>
            </p>
            <hr />
            {
                users.map((user, i) => {
                    return (
                        <div key={i} className="card">
                            <h4>Name : {user.name}</h4>
                            <p>Age {user.age}</p>
                            <p>Age {user.email}</p>
                        </div>
                    )
                })
            }
        </>
    )
};
export default Show