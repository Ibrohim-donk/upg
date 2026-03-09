import { Navbar } from '@material-tailwind/react'
import React from 'react'
import { Outlet } from 'react-router-dom'
import { StickyNavbar } from '../companents/Navbar'

const Layout = () => {
  return (
    <div>
        <StickyNavbar/>
        <Outlet/>
    </div>
  )
}

export default Layout