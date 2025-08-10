import React from 'react'
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu'
import { Button } from '../ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar'
import { ChevronDown, Heart, Layers2, LogOut } from 'lucide-react'
import Link from 'next/link'
import { signOut } from '@/app/utils/auth'

interface iAppProps{
    email: string
    name: string
    image: string
}

const UserDropdown = ({email, name, image}: iAppProps) => {
  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant={'ghost'} className="w-full h-auto p-0 hover:bg-transparent">
                <Avatar>
                    <AvatarImage src={image} alt='Profile image' />
                    <AvatarFallback>{name.charAt(0)}</AvatarFallback>
                </Avatar>
                <ChevronDown size={16} strokeWidth={2} className="ml-2 opacity-60" />
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-48" align='end'>
            <DropdownMenuLabel className='flex flex-col items-start'>
                <span className='text-sm font-medium text-foreground'>{name}</span>
                <span className='text-xs font-medium text-muted-foreground'>{email}</span> 
            </DropdownMenuLabel>
            <DropdownMenuSeparator/>
            <DropdownMenuGroup>

            <DropdownMenuItem asChild>
                <Link href="/favorites" className="w-full">
                    <Heart size={16} strokeWidth={2} className="mr-2 opacity-60" />
                    <span>

                    Favorites Jobs
                    </span>
                </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
                <Link href="/my-jobs" className="w-full">
                    <Layers2 size={16} strokeWidth={2} className="mr-2 opacity-60" />
                    <span>

                    My Job Listing
                    </span>
                </Link>
            </DropdownMenuItem>
            </DropdownMenuGroup>
             <DropdownMenuSeparator/>
            <DropdownMenuItem asChild>
                <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <Button className='w-full flex items-center gap-2 p-0 justify-start' variant={'ghost'}>
                <LogOut size={16} strokeWidth={2} className="opacity-60" />
                <span>Logout</span>
            </Button>
          </form>
            </DropdownMenuItem>
    </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default UserDropdown
