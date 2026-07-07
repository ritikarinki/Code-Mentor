import React from 'react'
import image from "../assets/login.png";
import { useState } from 'react';
import { useNavigate } from "react-router-dom";

const Login = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const handleSubmit = async () => {
  
    const response = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })

      
    });

    

    const data = await response.json();

    console.log(data);
    
    setMessage(data.message);
    if(data.success){
    localStorage.setItem("userName", data.name);
    localStorage.setItem("email", email);
  

    navigate("/");

  }
  
}
    
  return (
   <div className='relative left-70 top-3 max-w-6xl mr-10 min-h-screen p-6  bg-blue-100 flex' >
      <div className='w-1/2 h-[700px] object-cover bg-amber-200'>
      <img src= {image}></img>
      </div>

      {/* sign in */}

      <div className='w-1/2 h-[700px]  p-7 flex flex-col gap-5 bg-white'>
      <div>
        <h1 className='font-bold text-3xl '> Welcome Back User</h1>
        <p>Login and Continue Learning with us</p>
        </div>

       

           <div className='flex flex-col gap-2'>
           <h1 className='font-bold'>Email Address</h1>
           <input type="email"
            placeholder='Enter Your Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='w-full h-10 p-2 rounded-md bg-white border-gray-300 border-2 outline-0'></input>
           </div>

           <div className='flex flex-col gap-2'>
           <h1 className='font-bold'>Password</h1>
           <input type="password"
            placeholder='Enter your Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='w-full h-10 p-2 rounded-md bg-white border-gray-300 border-2 outline-0'></input>
           </div>

        

           <button 
           className='bg-blue-600 w-full p-2 rounded-md text-white hover:bg-blue-700'
           onClick={handleSubmit}>
            Login
            </button>
            {message && (
  <p className="text-green-600 font-semibold">
    {message}
  </p>
  )}
  
  <h2>Don't have an Account? <a href="/sign" className="text-blue-700">Sign Up</a></h2>
            
          
        </div>
      </div>

  )
}
export default Login
