import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

function SinglePatient() {
    const [data, setData] = useState([])
    const { id } = useParams()
    async function getInfo() {
        try {
            let res = await axios.get(`https://doc-back.onrender.com/patients/${id}`);
            console.log(res.data);
            setData(res.data)

        }
        catch (error) {
            console.log(error)
        }
        finally {
            console.log("Patients Data")
        }
    }
    useEffect(() => {
        getInfo()
    }, [])
    return (
        <>
            <h1>Patinets complete info</h1>
            <h2>Name:{data.name}</h2>
            <h3>Age:{data.age}</h3>
            <h4>Doctor Name:{data.doctor?.name}</h4>
        </>
    )
}
export default SinglePatient