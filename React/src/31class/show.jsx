import { useSelector, useDispatch } from "react-redux";
import { incByVal } from "./demoSlice";
import { useState, useEffect } from "react";
import { fetchUsersFromApi } from "./userSlice";
import "./style.css";

const Show = () => {
    const count = useSelector(state => state.abc.count);
    const users = useSelector(state => state.xyz.users)
    const dispatch = useDispatch();
    const [no, setNo] = useState(50);
    useEffect(() => {
        dispatch(fetchUsersFromApi())
    }, []);
    console.log("before return",users);
    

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
                            <p>email {user.email}</p>
                        </div>
                    )
                })
            }
        </>
    )
};
export default Show