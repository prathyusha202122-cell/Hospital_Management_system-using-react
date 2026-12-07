import React from "react";
import { Navigate } from "react-router-dom";
function ProtectedRoute({children}){
    let user=localStorage.getItem('hmsuser');
    if(!user){
        return <Navigate to="/login"/>
    }
    return children;
}
export default ProtectedRoute