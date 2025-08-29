"use client";
import React from 'react';
import { useEffect, useState } from 'react';
import { FaMoon } from 'react-icons/fa';
import { BsSunFill } from 'react-icons/bs';


const ThemeToggle = () => {
    const [darkMode, SetDarkMode]= useState(true);


    useEffect(() => {
        const theme = localStorage.getItem("theme")
        if (theme === "dark") SetDarkMode(true)
    }, [])

    useEffect(() => {
        if (darkMode){
            document.documentElement.classList.add('dark')
            localStorage.setItem("theme", "dark")
            console.log("☀️ dark mode ON")
        }else{
            document.documentElement.classList.remove('dark')
            localStorage.setItem("theme", "light")
            console.log("☀️ Light mode ON")
        }
    }, [darkMode])
  return (
    <div className='relative w-12 h-6 flex items-center 
                    bg-purple-400 dark:bg-gray-600 cursor-pointer rounded-full p-1'
    onClick={() => SetDarkMode(!darkMode)}
    >
        <FaMoon className='text-white' size={12} />
        <div 
            className='absolute bg-white dark:bg-medium w-4
                        h-4 rounded-full shadow-md transform 
                        transition-transform duration-300 '
            style={darkMode ? {left: "2px"} : {right: "2px"}}
        ></div>

        <BsSunFill 
            className='ml-auto text-purple-400'
            size={12}
        />
    </div>
  )
}

export default ThemeToggle