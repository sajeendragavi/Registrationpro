import React, { useState } from 'react'

const Login = () => {

    const [isLoginMode, setIsLoginMode] = useState(false) 

    
  return (
    <div className='w-[430px] bg-white p-8 rounded-2x1 shadow-lg'>
        {/* Header Title*/}

        <div className='flex justify-center mb-4'>
            <h2 className='text-3x1 font-semibold textcenter'>{isLoginMode ? "Login" : "Sign Up"}</h2>
        </div>
   

    {/*tab control*/}
    <div className='relative flex h-12 mb-6 border border-gray-300 rounded-full overflow-hidden'>
        <button onClick={() => setIsLoginMode(true) } className={`w-1/2 text-lg font-medium transition-all z-10 ${isLoginMode ? "text-white" : "text-black"}`} >
            Login
            </button>
        <button onClick={() => setIsLoginMode(false)} className={`w-1/2 text-lg font-medium transition-all z-10 ${!isLoginMode ? "text-white" : "text-black"}`}>
            Sign Up
            </button>
        <div className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-blue-500 via-purple-300 to-pink-200 ${isLoginMode ? "left-0" : "left-1/2"}`}></div>
    </div>

    {/*form section*/}
    <form>
        {!isLoginMode && (
            <input type='text' placeholder='Name' required className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400' />
        )}
   

    {/*Shared input field*/}
    <input type="email" placeholder='Email Address' required className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400' />
    <input type = "password" placeholder='Password' required className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400' />

    {/* SignUp field */}
    {!isLoginMode && (
        <input type='password' placeholder='Confirm Password' required className='w-full p-3 border-b-2 border-gray-300 outline-none focus:border-cyan-500 placeholder-gray-400' />

    )}

    {/*Forget password for login*/}
    {isLoginMode &&(
        <div className='text-right mt-2 mb-2'>
            <a href='#' className='text-cyan-600 hover: underline '>
                Forget Password?

            </a>
        </div>

    )}

    {/*Shared Button */}
    <button className='w-full p-3 bg-gradient-to-r from-blue-500 via-perple-300 to-pink-200 text-white rounded-full text-lg font-medium hover:opacity-90 transition mt-4 mb-4'>
        {isLoginMode ? "Login" : "SignUp"}
    </button>

    {/*Switch Link */}
    <p className='text-center text-gray-600'>{isLoginMode ? "Don't have an account" : "Already have an account"}
        <a href='#' onClick={(e)=> setIsLoginMode(!isLoginMode)} className='text-cyan-600 hover:underline'>
            {isLoginMode ? "Signup now" : "Login"}
        </a>
    </p>

  </form>

    </div> 
  )
}

export default Login;