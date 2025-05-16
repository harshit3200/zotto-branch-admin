import React, { useState } from "react";
import logo from '../../assets/Logo1.png';
import pana from '../../assets/pana.png';
import { Link } from "react-router-dom";
import useLogin from "../../hooks/auth/useLogin";
import { useNavigate } from "react-router-dom";

export default function SuperAdminLogin() {
 const [email, setEmail] = useState("")
 const [password, setPassword] = useState("")
 const { adminLogin, loading } = useLogin();  
 
 const navigate = useNavigate();

   const handleSubmit=async(e)=>{
    e.preventDefault();
    const result= await adminLogin(email, password);
    if(result){
      navigate("/dashboard");
    }
    
   }



  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-white">
      <div className="flex flex-col lg:flex-row w-full h-full lg:h-screen">
        {/* Left Side - Illustration and Logo */}
        <div className="w-full lg:w-1/2 bg-gray-50 p-10 flex flex-col justify-center items-center relative overflow-hidden">
          <img src={logo} alt="Logo" className=" lg:w-30 w-25 lg:mb-10"/>
          <img src={pana} alt="Illustration" className="lg:block md:block hidden size-100"/>
        </div>

        {/* Right Side - Form */}
        <div className="w-full lg:w-1/2 p-8 lg:p-16 flex flex-col justify-center items-center bg-white text-center">
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">Welcome</h1>
          <h2 className="text-lg lg:text-xl font-semibold mb-4 lg:mb-6">Branch Admin Login</h2>
          <p className="mb-6 text-gray-600 text-sm lg:text-base">Log in to your account to continue</p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Email"
              className="w-[90%] p-3 mb-4 border border-rose-400 rounded-full focus:outline-none lg:mb-8"
              onChange={(e)=>setEmail(e.target.value)}
            />
          

          
            <input
              type="password"
              placeholder="Password"
              className="w-[90%] p-3 mb-4 border border-rose-400 rounded-full focus:outline-none"
              onChange={(e)=>setPassword(e.target.value)}
            />
          

          <div className="w-[90%] flex justify-end mb-6">
            <button className="text-sm text-rose-400">Forget your password ?</button>
          </div>
          {/* <Link to='/dashboard'> */}
            <button type="submit" className="bg-rose-400 text-white p-3 rounded-xl w-32 shadow-md hover:bg-pink-600 focus:outline-none focus:ring-0 border-0">
              Login
            </button>
          {/* </Link> */}
          </form>
        </div>
      </div>
    </div>

   
  );
}
