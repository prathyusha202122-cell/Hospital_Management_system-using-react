import React, { useState, useEffect,useMemo } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';
function Doctors() {
    const [Doctors, setArr] = useState([]);
    const [search,setSearch]=useState('')
    const [formdata,setFormData]=useState({
        name:"",
        salary:"",
        gender:"",
        age:"",
        specialization:"",
    });
    const [editId,setEditId]=useState(null)
    function handleChange(e){
        setFormData({
            ...formdata,
            [e.target.name]:e.target.value
        })
    }
    
    async function handleSubmit() {
        try {
            if(editId){
                let res=await axios.put(`https://doc-back.onrender.com/doctors/${editId}`,formdata);
        console.log(res.data);
            }
            else{
                let res=await axios.post("https://doc-back.onrender.com/doctors",formdata);
        console.log(res.data);
            }
            setEditId(False)
    }
    catch(error){
        console.log(error)
    }
    finally{
        console.log("data of daoctor")
    }
}
function handleEdit(doctorInfo){
    setFormData({
        name:doctorInfo.name,
        age:doctorInfo.age,
        gender:doctorInfo.gender,
        salary:doctorInfo.salary,
        specialization:doctorInfo.specialization
    },setEditId(doctorInfo.id))
}
    async function handleDelete(doctorid){
        try {
            let res = await axios.delete(`https://doc-back.onrender.com/doctors/${doctorid}`);
            console.log(res.data);
            getData()

        }
        catch (error) {
            console.log(error)
        }
        finally {
            console.log("doctors Data")
        }
    }
    async function getData(){
        try {
            let res = await axios.get("https://doc-back.onrender.com/doctors");
            console.log(res.data);
            setArr(res.data)

        }
        catch (error) {
            console.log(error)
        }
        finally {
            console.log("doctors Data")
        }

    }
    useEffect(() => {
        getData()
    }, [])
    const filteredDoctors=useMemo(()=>{
        console.log("everytime i will work during filtering");
        return Doctors.filter((doctor)=>{
        return (doctor.name||"").toLowerCase().includes(search.toLowerCase())
    });},[Doctors,search])
    return (
        <>
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="enter doctorname" name="name" value={formdata.name} onChange={handleChange}/>
            <input type="text" placeholder="enter salary" name="salary" value={formdata.salary} onChange={handleChange}/>
            <input type="text" placeholder="enter gender" name="gender" value={formdata.gender} onChange={handleChange}/>
            <input type="text" placeholder="enter age" name="age" value={formdata.age} onChange={handleChange}/>
            <input type="text" placeholder="enter specialization" name="specialization" value={formdata.specialization} onChange={handleChange}/>
            <button>Add Doctor</button>

        </form><br/>
        <center>
            <input type="text" placeholder="enter doctor name" name="search" value={search} onChange={(e)=>setSearch(e.target.value)}/>
        </center>
            <h1>Doctors</h1>
            {
                 Doctors.length === 0 ? <> no doctors </> :
                    <>

                    <h1>doctors information</h1>
                        <div id="card">
                            {
                                filteredDoctors.length === 0 ? <> no doctors exists with that name</> :
                            
                                 <>
                                 {

                                filteredDoctors.map((v, i) => (
                                    <div key={v.id}>
                                        <h2>doctor name:{v.name}</h2>
                                        <h3>doctor salary:{v.salary}</h3>
                                        <h4>doctor gender:{v.gender}</h4>
                                        <button onClick={()=>handleDelete(v.id)}>Delete Doctor</button>
                                        <button onClick={()=>handleEdit(v)}>Edit button</button>
                                    </div>

                                ))}
                                 </>
}
                        </div>
                            

                    </>
            }
            </>
    )
}

export default Doctors