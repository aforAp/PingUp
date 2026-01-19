
import React, { useState } from 'react'
import SideBar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
import { Menu, X } from 'lucide-react';
import { dummyUserData } from '../assets/assets';
import Loading from '../components/Loading';
import { SideBars } from '../components/Tailwind';
const Layout = () => {
    const user = dummyUserData
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return user ? (
    <div className='w-full flex h-screen'>
        <SideBar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

        <div className='flex-1 bg-slate-50'>
            {/* flex-1 will sue entrie space */}
            <Outlet />
        </div>
        {
            sidebarOpen ? 
            <X className={SideBars} onClick={()=> setSidebarOpen(false)}/>
            :
            <Menu className={SideBars} onClick={()=> setSidebarOpen(false)}/>
        }
    </div>
  ) : (
    <Loading />
  )
}

export default Layout
