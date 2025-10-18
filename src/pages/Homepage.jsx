import React from 'react'
import { useNavigate } from 'react-router-dom'

const Homepage = () => {
    const navigate=useNavigate()
    const Signup=()=>{
        navigate("/signup")}
        const Login=()=>{navigate("/login")}
    
  return (
    <div>
        <button className="btn" onClick={Login}>Login</button>
        <button className="btn" onClick={Signup}>Signup</button>
    </div>
  )
}

export default Homepage