import React from 'react'
import image from "../assets/profile.png";
import { useState } from 'react';
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { Mail } from 'lucide-react';
import { UserRound } from 'lucide-react';
import { LockKeyhole } from 'lucide-react';



const Sign = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
   const navigate = useNavigate();
  

  const handleSubmit = async () => {
    

    if(password !== confirmPassword){
      alert("Passwords do not match");
      return;
    }

    const response = await fetch("http://localhost:3000/sign", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        name,
        email,
        password
      })

      
    });

     const data = await response.json();

  if(data.success){
    setMessage("✅ Account created successfully!");
    localStorage.setItem("userName", data.name);
    localStorage.setItem("email", data.email);
    navigate("/");
  }



    console.log(data);
  };
  
  return (
    <div className='relative left-70 top-3 max-w-6xl mr-10 min-h-screen p-6  bg-blue-100 flex' >
      <div className='w-1/2 h-[700px] object-cover overflow-hidden bg-amber-200'>
      <img src= {image}></img>
      </div>

      {/* sign in */}

      <div className='w-1/2 h-[700px] bg-white  p-7'>
        <h1 className='font-bold text-3xl '>Create Account</h1>
        <p>Sign up and Start Learning with us</p>

        <div className='h-[600px] px-8 py-8 flex flex-col gap-8'>
            <div className='flex flex-col gap-2'>
            <h1 className='font-bold'>Full Name</h1>
             <div className="relative">
             <UserRound  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
           <input type="text"
            placeholder='Enter Your Full Name'
            value={name}
            onChange={(e) => setName(e.target.value)}
            className='w-full h-12  pl-12 pr-4  rounded-md bg-white border-gray-300 border-2 outline-0'></input>
            </div>
            </div>

           <div className='flex flex-col gap-2'>
           <h1 className='font-bold'>Email Address</h1>
            <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
           <input type="email"
            placeholder ='Enter Your Email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className='w-full h-12 pl-12 pr-4   rounded-md bg-white border-gray-300 border-2 outline-0'></input>
           </div>
           </div>
        

           <div className='flex flex-col gap-2'>
           <h1 className='font-bold'>Password</h1>
           <div className="relative">
           <LockKeyhole className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
           <input type="password"
            placeholder='Create a Password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className='w-full h-12 pl-12 pr-4  rounded-md bg-white border-gray-300 border-2 outline-0'></input>
           </div>
           </div>

           <div className='flex flex-col gap-2'>
           <h1 className='font-bold'> Confirm Password</h1>
           <div className="relative">
           <LockKeyhole className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
           <input type="password"
           value={confirmPassword}
           onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder='Confirm your Password'

            className='w-full h-12 pl-12 pr-4  rounded-md bg-white border-gray-300 border-2 outline-0'></input>
            </div>
            </div>

           <button 
           className='bg-blue-600 w-full p-2 rounded-md text-white hover:bg-blue-700'
             onClick={handleSubmit}>
            Sign Up
            </button>
             <div className='flex'>
            <h2>Already have an account?</h2>
            <Link to="/login" className="text-blue-700">Login
             </Link>
            </div>
            {message && (
  <p className="text-green-600 font-semibold">
    {message}
  </p>
)}
          
        </div>
      </div>
    </div>
  )
}

export default Sign
