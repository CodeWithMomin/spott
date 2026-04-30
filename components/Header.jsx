"use client"
import Image from 'next/image'
import Link from 'next/link'
import React, { useState } from 'react'
import {  SignInButton, UserButton } from '@clerk/nextjs'  // ✅ Use Show instead

import { Button } from "@/components/ui/button"
import { Authenticated, Unauthenticated } from 'convex/react'
import {BarLoader} from "react-spinners"
import { useStoreUser } from '@/hooks/use-store-user'
import { Building, Plus, Ticket } from 'lucide-react'
const Header = () => {
  const {isLoading}=useStoreUser()
  const [showUpgrageModel,setShowUpgradeModel]=useState(false)
  return (
    <>
      <nav className='fixed top-0 left-0 right-0 bg-background/80 backdrop-blur-xl z-20 border-b'>
        <div className='max-w-7xl mx-auto px-8 py-4 flex items-center justify-between'>
          {/* logo */}
          <Link href="/" className='flex items-center'>
            <Image
              src="/spott.png"
              alt="spott logo"
              width={500}
              height={500}
              className='w-full h-11'
            />
          </Link>

          {/* Right side actions */}
          <div className='flex items-center'>

            <Button variant='ghost' size="sm" onClick={()=>
              setShowUpgradeModel(true)}>
              Pricing
            </Button>

            <Button variant='ghost' size='sm' asChild className="mr-4">
              <Link href="/explore">Explore</Link>
            </Button>
           <Authenticated>     {/* ✅ replaces <SignedIn> */}
            <Button  asChild className="mr-4 size-sm">
              <Link href="/create-event">
              <Plus className='w-4 h-4'/>
              <span className='hidden sm:inline'>Create Event</span>
              </Link>
            </Button>
              <UserButton >
                <UserButton.MenuItems>
                  <UserButton.Link
                  label='my-tickets'
                  labelIcon={<Ticket size={16}/>}
                  href="/my-tickets"
                  />
                   <UserButton.Link
                  label='my-events'
                  labelIcon={<Building size={16}/>}
                  href="/my-events"
                  />
                  <UserButton.Action label='manageAccount'/>
                </UserButton.MenuItems>
              </UserButton>
            </Authenticated>

            <Unauthenticated>
             {/* ✅ replaces <SignedOut> */}
              <SignInButton mode="modal">
                <Button className="size-sm">
                  Sign In
                </Button>
              </SignInButton>
               </Unauthenticated> 
          </div>
        </div>

       {isLoading && ( <div className='absolute bottom-0 left-0 w-full'>
          <BarLoader width={"100%"} color='#985567'/>
        </div>)}
      </nav>
    </>
  )
}

export default Header