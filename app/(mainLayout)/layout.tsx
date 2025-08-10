import Navbar from '@/components/general/Navbar'
import React, { ReactNode } from 'react'

const MainLayout = ({children}: {children:ReactNode}) => {
  return (
            <div className="container mx-auto px-4 md:px-6 lg:px-8">

        <Navbar/>
        {children}
      
    </div>
  )
}

export default MainLayout
