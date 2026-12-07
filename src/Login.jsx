import React,{useState} from 'react'
import {useNavigate} from 'react-router-dom'
function Login(){
    const [username,setUsername]=useState('')
    const navigate=useNavigate();
    function handleChange(e){
        setUsername(e.target.value)
    }
    function handleSubmit(){
        alert('form submitted successfully');
        localStorage.setItem('hmsuser',username)
        navigate('/')
    }
    return(
    <>
    <h1>signup form</h1>
    <form onSubmit={handleSubmit}>
    <input type="text" placeholder="enter username" value={username} name="username" onChange={handleChange}/>
    <button>log in</button>
    </form>
    <h1>{username}</h1>
    </>
    )
}
export default Login 