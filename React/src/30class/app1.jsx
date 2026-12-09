import { useSelector } from "react-redux";
const App=()=>{
const {count,country,records}=useSelector((state)=>{return state.abc})
// console.log(data);

    return(
        <>
        <h2>16 Sep | Redux | Part 1 & 2</h2>
        count is {count} <br />
        country is {country}
        {
          records.map((row)=>{
            return(
                <div key={row.roll}>
                    <p>roll {row.roll}</p>
                    <p>roll {row.roll}</p>
                </div>
            )
          })
        }
        </>
    )
};

export {App}