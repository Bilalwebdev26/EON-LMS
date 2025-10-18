import React from 'react'
import { Link, useNavigate } from 'react-router'
import { ChevronDown } from "lucide-react";
import NavbarLinks from './NavbarLinks';
const Header = () => {
  const navigate = useNavigate()
  return (
    <div className='bg-[#325343] text-white'>
        <div className="flex items-center justify-between px-8 py-4">
            {/* Logo */}
            <div onClick={()=>{navigate("/")}} className="">
                <h1 className='cursor-pointer text-base md:text-2xl font-black bbh-sans-bartle-regular'>Therapist</h1>
            </div>
            {/* button */}
            <div className="space-x-2">
               <NavbarLinks/>
            </div>
        </div>
    </div>
  )
}

export default Header