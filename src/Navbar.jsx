import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
function Navbar() {
    const user = localStorage.getItem('hmsuser');
    const navigate = useNavigate()
    function handleLogout() {
        localStorage.removeItem('hmsuser');
        navigate('/Login')
    }
    return (
        <div className="Navbar">
            <Link to='/'>Home</Link>
            <Link to='/Doctors'>Doctors</Link>
            <Link to='/Patients'>Patients</Link>
            {
                user ?
                    <><button onClick={handleLogout}>Logout</button>
                        <h4>{user}</h4>
                    </> :

                    <Link to='/Login'>Login</Link>

            }
        </div>
    )
}
export default Navbar