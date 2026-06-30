import { UserButton } from '@clerk/nextjs'
import React from 'react'
import { ThemeToggle } from '@/components/ThemeToggle'

function DashboardHeader() {
  return (
    <div className='p-5 shadow-sm border-b flex justify-between items-center bg-background'>
        <div>
          {/* Add Search or other tools here if needed */}
        </div>
        <div className='flex items-center gap-4'>
            <ThemeToggle />
            <UserButton afterSignOutUrl='/'/>
        </div>
       
    </div>
  )
}

export default DashboardHeader