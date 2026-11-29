
import { Demo } from "./demo"
const App=()=>{

    return(
        <>
        <h2>6 Sep | Type checking | UseState | UseRef | part 1 & 2</h2>
        <Demo/>
        <hr />
        <Demo name="manish" roll="21" />
        <hr />
        <Demo roll={121} name ="rakesh"/>
        <hr />
        <Demo roll="7100" name =""/>
        <hr />
        <Demo/>
        
        </>
    )
}

export {App}