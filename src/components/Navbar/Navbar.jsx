import React, { useEffect } from 'react'
import { FiMenu, FiX } from "react-icons/fi";
import {FaGithub,FaLinkedin} from "react-icons/fa"
import { useState } from 'react';
const Navbar = () => {
  const [activeSection,setActionSection] = useState("")
  const [isOpen,setIsOpen] = useState(false)
  const [isScroll,setIsScroll] = useState(false)

useEffect(()=>{
  setIsScroll(window.scrollY > 50)
})


  const handleMenuItemClick = (sectionId)=>{
    setActionSection(sectionId)
    setIsOpen(false)
  }



  const menuItems = [
    {id:"about",label:"About"},
    {id:"skill",label:"Skill"},
    {id:"experience",label:"Experience"},
    {id:"work",label:"Work"},
    {id:"education",label:"Education"},
  ]

  return (
    <nav className='bg-transparent '>
      <div className='text-white py-5 flex justify-between items-center'>
         <div className='text-lg font-semibold cursor-pointer'>
            <span className='text-[#8245ec]'>&lt;</span>
           <span className='text-white'>Nahid</span>
           <span className='text-[#8245ec]'>|</span>
           <span className='text-white'>Bhuyaa</span>
           <span className='text-[#8245ec]'>&gt;</span>
         </div>
         {/* desktop menu  */}
         <ul className='md:flex space-x-8 text-gray-300'>
          {menuItems.map((item)=>(
            <li key={item.id} className={`cursor-pointer hover:text-[#8245ec] ${
              activeSection == item.id ? "text-[#8245ec]":""
            }`}>
              <button onClick={()=>handleMenuItemClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
         </ul>
      </div>
    </nav>
  )
}

export default Navbar
