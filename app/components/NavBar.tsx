"use client"
import { UserButton, useUser } from '@clerk/nextjs'
import { FolderGit2, Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'
import { checkAndAddUser } from '../action'

const NavBar = () => {

    const {user} = useUser()

    const [menuOpen, setMenuOpen] = useState(false)
    const pathname = usePathname()


    const navLinks = [
        { href: "/general-projects", label: "Collaborations" },
        { href: "/", label: "Mes projets" }
    ]

    useEffect(() => {
        if(user?.primaryEmailAddress?.emailAddress && user?.fullName){
            checkAndAddUser(user?.primaryEmailAddress?.emailAddress, user?.fullName)
        }
    }, [user])

    const isActiveLink = (href: string) =>
        pathname.replace(/\/$/, "") === href.replace(/\/$/, "")


    const renderLinks = (className: string) =>
        navLinks.map(({ href, label }) => {
            return <Link key={href} href={href} className={`btn-sm bouton ${className} ${isActiveLink(href) ? "btn-primary" : ""}`}>
                {label}
            </Link>
        })


    return (
        <div className='border-b border-base-300 px-5 md:px-[10%] py-4 relative'>
            <div className='flex justify-between items-center'>
                <div className="flex items-center">
                    <div className="bg-primary-content text-primary rounded-full p-2">
                        <FolderGit2 className="w-4 h-4" />
                    </div>
                    <span className="ml-3 font-bold text-xl md:text-2xl">
                        Work <span className="text-primary">Track</span>
                    </span>
                </div>

                <button className='btn sm:hidden bouton w-fit btn-sm' onClick={() => setMenuOpen(!menuOpen)}>
                    <Menu className='w-4' />
                </button>

                <div className='hidden sm:flex space-x-4 items-center'>
                    {renderLinks("btn")}
                    <UserButton />
                </div>
            </div>

            <div className={`absolute top-0 w-full h-screen flex flex-col gap-2 p-4 transition-all
                duration-300 sm:hidden bg-white z-50 ${menuOpen ? "left-0" : "-left-full"}`}>
                <div className='flex justify-between items-center'>
                    <UserButton />
                    <button className='btn bouton w-fit btn-sm' onClick={() => setMenuOpen(!menuOpen)}>
                        <X className='w-4' />
                    </button>
                </div>
                {renderLinks("btn")}
            </div>
        </div>
    )
}

export default NavBar