import OnBoardingForm from '@/components/forms/onboarding/OnBoardingForm'
import React from 'react'
import { prisma } from '../utils/db'
import { redirect } from 'next/navigation'
import { requireUser } from '../utils/requireUser'

const checkIfUserIsOnBoarded = async(userId: string) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select:{
      onBoardingCompleted: true,
    }
  })

  if(user?.onBoardingCompleted === true) {
    // If the user is already onboarded, redirect them to the home page
    return redirect('/')
  }

  return user
  
}
const OnBoardingPage = async() => {
  const session = await requireUser()

await checkIfUserIsOnBoarded(session?.id as string)

  return (
    <div className='min-h-screen w-screen flex flex-col items-center justify-center py-10'>
        <OnBoardingForm/>
    </div>
  )
}

export default OnBoardingPage
