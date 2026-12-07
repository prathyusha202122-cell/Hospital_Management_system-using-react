import React from "react"
import Home from "./Home.jsx"
import Doctors from "./Doctors.jsx"
import Patients from "./Patients.jsx"
import Login from "./Login.jsx"
import Navbar from "./Navbar.jsx"
import NotFound from "./NotFound.jsx"
import SinglePatient from "./SinglePatient.jsx"
import SingleDoctor from "./SingleDoctor.jsx"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import ProtectedRoute from "./ProtectedRoute.jsx"

function App(){
  return (
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/Doctors' element={<ProtectedRoute><Doctors/></ProtectedRoute>}/>
      <Route path='/Patients' element={<ProtectedRoute><Patients/></ProtectedRoute>}/>
      <Route path="*" element={<NotFound/>}/>
      <Route path="/patients/:id" element={<SinglePatient/>}/>
      <Route path="/doctors/:id" element={<SingleDoctor/>}/>
      </Routes>
      </BrowserRouter>
  )
}
export default App