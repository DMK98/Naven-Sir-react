import PT from "prop-types";
const Demo=(props)=>{
    return(
        <>
        <h2>Demo component</h2>
           Roll:{props.roll}  <br />
           name:{props.name} 
        </>
    )
}
Demo.propTypes={
    roll:PT.number.isRequired,
    name:PT.string.isRequired
};
export {Demo}