import { LockOpen } from 'lucide-react'
import { ArrowRight } from 'lucide-react'
import { Eye } from 'lucide-react'
import { EyeOff } from 'lucide-react'
import { Motorbike } from 'lucide-react'
import { EyeClosed } from 'lucide-react'
import { MoveRight } from 'lucide-react'
import { Mail } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router'

const Login = () => {
  const [showPassword, setShowPassword] = React.useState(false)
  return (
    <div className='min-h-screen w-full flex items-center justify-center bg-gray-50 p-4'>
      <div className='w-full max-w-[75%] h-auto flex flex-col md:flex-row rounded-3xl shadow-lg overflow-hidden bg-white border border-slate-200'>
        <div className='Part1 h-64 md:h-auto md:w-1/2 relative'>
          <img
            src='https://i.pinimg.com/736x/28/3d/98/283d98fe3eaa542e337db4d1a6be4482.jpg'
            className='w-full h-full object-cover'
          />
          <div className='absolute inset-0 bg-black/50 flex flex-col  p-8 items-start justify-between gap-3'>
          <div className="w-full flex gap-3">

            <button className='bg-[#e11d48] rounded-md text-white p-2 flex items-center gap-2 mb-4'>
              <Motorbike />
            </button>

             <h1 className="text-2xl md:text-md font-extrabold leading-tight text-white ">
              RANA
              <span className="text-[#e11d48]  ml-3">
                AUTOMOBILES
              </span>
            

           
            </h1>
             

          </div>
            <div className="">
              <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-white ">
              Precision Parts for{" "} <br />
              <span className="text-[#e11d48] italic">
                Ultimate 
              </span>
              <br />

              Performance
            </h1>
            <p className="mt-4 text-gray-200 max-w-lg text-sm md:text-base lg:text-lg">
              Experience the thrill of the ride with our premium motorcycle spare parts. Engineered for performance, built to last.
            </p>
            </div>
          </div>
        </div>
        <div className='Part2 h-full md:w-1/2 bg-[#f3f4f6] flex items-center justify-center p-6'>
          <div className='w-full max-w-md flex flex-col h-full'>
            <h2 className='text-2xl md:text-3xl font-bold text-gray-800 mb-2'>Welcome Back</h2>
            <p className='text-gray-600  mb-6'>Please enter your login details below.</p>

            <form className='flex flex-col gap-4 w-full'>
              <div>
                <label className='text-sm font-medium text-gray-700'>Email</label>
                <div className='bg-white p-3 rounded-lg w-full border border-gray-300 flex items-center mt-1'>
                  <Mail className='text-gray-400 mr-2' />
                  <input
                    type='email'
                    placeholder='Enter your email'
                    className='flex-1 focus:outline-none'
                  />
                </div>
              </div>
              <div>
                <label className='text-sm font-medium text-gray-700'>Password</label>
                <div className='bg-white p-3 rounded-lg w-full border border-gray-300 flex items-center mt-1'>
                  <LockOpen className='text-gray-400 mr-2' />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder='Enter your password'
                    className='flex-1 focus:outline-none'
                  />
                  {showPassword ? (
                    <Eye
                      className='cursor-pointer text-gray-400 ml-2'
                      onClick={() => setShowPassword(false)}
                    />
                  ) : (
                    <EyeOff
                      className='cursor-pointer text-gray-400 ml-2'
                      onClick={() => setShowPassword(true)}
                    />
                  )}
                </div>
              </div>

              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <input type='checkbox' id='remember' className='h-4 w-4 text-[#e11d48] focus:ring-[#e11d48]' />
                  <label htmlFor='remember' className='text-sm text-gray-700'>
                    Remember me
                  </label>
                </div>
                <Link to='/auth/forgot-password' className='text-sm text-[#e11d48] hover:underline'>
                  Forgot password?
                </Link>
              </div>

              <button
                type='submit'
                className='bg-[#e11d48] hover:bg-[#c9143a] text-white p-3 rounded-lg text-lg font-semibold flex items-center justify-center mt-4 w-full transition-colors'
              >
                <span>Sign In to Your Account</span>
                <ArrowRight className='ml-2' />
              </button>
            </form>

            <div className="w-full flex items-center gap-4 my-6">
              <div className='flex-1 h-[1px] bg-gray-300' />
              <p className='text-sm text-gray-500'>Or continue with</p>
              <div className='flex-1 h-[1px] bg-gray-300' />
            </div>

            <div className="w-full flex gap-4">
              <button className='bg-white border border-gray-300 hover:bg-gray-50 p-3 rounded-lg text-base font-medium flex items-center justify-center flex-1 transition-colors'>
                <img
                  src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtJbKMPTc5P0H57IG9vy4fbLU_zIQvdIDg8DAqdtC8ZQxoz2Kr6KdgOdd4wXTmT3B778hDrRKk_U6t8XSaGDni&s&ec=121528429'
                  alt='Google Logo'
                  className='w-5 h-5 mr-2'
                />
                <span>Google</span>
              </button>

              <button className='bg-white border border-gray-300 hover:bg-gray-50 p-3 rounded-lg text-base font-medium flex items-center justify-center flex-1 transition-colors'>
                <img
                  src='https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Facebook_Logo_(2019).png/512px-Facebook_Logo_(2019).png'
                  alt='Facebook Logo'
                  className='w-5 h-5 mr-2'
                />
                <span>Facebook</span>
              </button>
            </div>

            <p className='mt-6 text-center text-gray-600'>
              Don't have an account?{' '}
              <Link to='/auth/register' className='text-[#e11d48] font-semibold hover:underline'>
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
