const Page=({params})=>{
    return(
        <>
        <h2>Showing profile of {params.uname}</h2>
        <p>All data related to <strong> {params.uname}</strong>coming from ASP or database</p>
        </>
    )
}

export default Page;