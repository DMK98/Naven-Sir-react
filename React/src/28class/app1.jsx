import { useState } from "react";

const App = () => {
    const [number, setNumber] = useState(5);
    const [count, setCount] = useState(0);

    const square = number * number;

    return (
        <>
            <h2>Square: {square}</h2>

            <button onClick={() => setNumber(number + 1)}>
                Change Number
            </button>

            <button onClick={() => setCount(count + 1)}>
                Increase Count: {count}
            </button>
        </>
    );
};

export  {App};