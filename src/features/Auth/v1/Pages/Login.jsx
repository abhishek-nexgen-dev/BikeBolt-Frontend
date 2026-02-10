import { LockOpen } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { MoveRight } from 'lucide-react'
import { Mail } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const Login = () => {
  return (
    <div className='h-screen w-screen '>
      <div className='Login_Form w-[80%] h-[80%] flex rounded-3xl shadow-lg overflow-hidden mx-auto mt-[5vh] flex-row bg-red-500 border border-slate-200'>
        <div className='Part1 h-full w-1/2 relative'>
          <img
            src='https://i.pinimg.com/736x/28/3d/98/283d98fe3eaa542e337db4d1a6be4482.jpg'
            className='w-full h-full absolute z-20'
          />
          <div className='w-full h-full absolute z-40 bg-black/30 '></div>
        </div>
        <div className='Part2 h-full w-1/2 bg-[#f3f4f6] flex items-center justify-center '>
          <div className='w-[70%] h-[80%] mx-auto flex flex-col  items-start'>
            <h2 className='text-3xl font-bold'>Welcome Back</h2>

            <p>Please enter your login details below.</p>

            <form className='flex flex-col gap-4 mt-4 w-full'>
              <label className='text-sm font-medium'>Email</label>
              <div className='bg-white p-2 rounded-lg  w-full border border-gray-300 flex items-center'>
                <Mail />
                <input
                  type='email'
                  placeholder='Email'
                  className='p-2  w-full focus:outline-none focus:bg-white'
                />
              </div>
              <label className='text-sm font-medium'>Password</label>
              <div className='bg-white p-2 rounded-lg  w-full border border-gray-300 flex items-center'>
                <LockOpen />
                <input
                  type='password'
                  placeholder='Password'
                  className='p-2  w-full focus:outline-none focus:bg-white'
                />
              </div>

              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <input type='checkbox' id='remember' className='h-4 w-4' />
                  <label htmlFor='remember' className='text-sm'>
                    Remember me
                  </label>

                </div>
                <Link to='/auth/forgot-password' className='text-md text-[#e1254e]'>
                  Forgot password?
                </Link>
              </div>

              <button
                type='submit'
                className='bg-[#e11d48] text-white p-3 rounded-lg text-xl flex gap-3 items-center justify-center mt-4 w-full'
              >
                <p className='font-bold '>Sign In to Your Account</p>

                <ArrowRight />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
