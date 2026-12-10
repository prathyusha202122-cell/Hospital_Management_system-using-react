import React,{useContext} from 'react'
import useFetch from './useFetch.jsx'
import { Link } from 'react-router-dom';
import { HelloContext } from "./App"
function Patients(){
    const details=useContext(HelloContext);
    const {data,load,error}=useFetch("https://doc-back.onrender.com/patients")
    if(load){
        return <h1>patients data is loading.....</h1>
    }
    if(error){
        return <h1>error in patients</h1>
    }
    return(
    <>
    <h1>Patients</h1>{
        data.length===0 ? <h1>Patients not available</h1> : (
        <>
        <h1>Patients Information</h1>
        <div>
            <h1>Hospital Management System</h1>
    <h2>Hospita Name:{details.name}</h2>
    <h2>Hospital CEO:{details.CEO}</h2>
    <h2>Hosiptal CoFounder:{details.CoFounder}</h2>
        </div>
        <div id="card">
            {
                data.map((v,i)=>(
                    <div key={v.id}>
                        <h2>patient name:{v.name}</h2> 
                        <h3>patient disease:{v.disease}</h3>
                        <h4>patient gender:{v.gender}</h4>
                        
<Link to={`/patients/${v.id}`}>View Patient Details</Link>
                        </div>
                ))
            }
        </div>
        </>)
    }
    </>
    )
}
export default Patients