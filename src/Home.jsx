import React, { useContext } from "react"
import { HelloContext } from "./App"
function Home(){
    const details=useContext(HelloContext);
    return(
    <>
    <h1>Hospital Management System</h1>
    <h2>Hospita Name:{details.name}</h2>
    <h2>Hospital CEO:{details.CEO}</h2>
    <h2>Hosiptal CoFounder:{details.CoFounder}</h2>
    </>
    )
}
export default Home