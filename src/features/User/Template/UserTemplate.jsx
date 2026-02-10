import React from 'react'
import { Outlet } from 'react-router'
import NavBar from '../../Users/Components/v1/NavBar'
import Footer from '../../Users/Components/v1/Footer'

const UserTemplate = () => {
  return (
    <div className='bg-[#f6f7f7]'>
        <NavBar />
        <Outlet />
        <Footer />
    </div>
  )
}

export default UserTemplate