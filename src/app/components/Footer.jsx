import React from 'react'
import Link from 'next/link'

function Footer() {
    return (
        <div className='w-full h-[130px] bg-black sm:flex hidden text-white justify-around items-center gap-10 py-5'>
            <h2 className='text-xl font-bold'>VigoMart</h2>
            <div className='flex flex-col gap-2'>
                <h2 className='text-sm font-bold'>Account</h2>
                <div className='flex flex-col gap-1'>
                    <Link href={"/"} className='underline text-xs'>My Account</Link>
                    <Link href={"/"} className='underline text-xs'>Login / Register</Link>
                    <Link href={"/"} className='underline text-xs'>Cart</Link>
                </div>
            </div>
            <div className='flex flex-col gap-2'>
                <h2 className='text-sm font-bold'>Quick Links</h2>
                <div className='flex flex-col gap-1'>
                    <Link href={"/"} className='underline text-xs'>Contact</Link>
                    <Link href={"/"} className='underline text-xs'>About</Link>
                    <Link href={"/"} className='underline text-xs'>Privacy Policy</Link>
                </div>
            </div>
        </div>
    )
}

export default Footer
