import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Logo from '@/public/logo.png'
import LoginForm from '@/components/forms/LoginForm'

const Login = () => {
  return (
    <div className='min-h-screen w-screen flex items-center justify-center'>
      <div className='flex w-full max-w-sm flex-col gap-6'>
        <Link href="/" className='text-2xl font-bold flex items-center self-center'>
          <Image src={Logo} alt='Logo' className='size-10' />
          <h1 className='text-2xl font-bold'>Job</h1>
          <span className='text-primary font-bold text-2xl'>Fulton</span>
        </Link>

        <LoginForm/>
      </div>
    </div>
  )
}

export default Login
