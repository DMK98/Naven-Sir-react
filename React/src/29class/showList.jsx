import { useMemo, useEffect, useDeferredValue } from "react";
const ShowList = (props) => {
    const dv = useDeferredValue(props.input);
    const list = useMemo(() => {
        const x = [];
        for (let i = 1; i < 2000; i++) {
            {
                x.push(<div key={i}>{dv}</div>);
            }           
        }
         return x;
    }, [dv])

    useEffect(() => {
        console.log(props.input + ":" + dv);

    }, [props.input, dv])
    return list;
}

export default ShowList;