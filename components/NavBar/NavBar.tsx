import React from 'react'
import ThemeToggle from '../ThemeToggle/ThemeToggle'

const NavBar = () => {
  return (
    <nav className='flex justify-between items-center text-black  dark:bg-dark dark:text-white '>
        <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="lucide lucide-book-minus-icon lucide-book-minus"
        >
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>
            <path d="M9 10h6"/>
        </svg>

        <div className='flex items-center'>
            {<div className="w-40 bg-inherit">
                <select 
                    className=" w-[100px] px-4 py-2 border-none rounded-md 
                                focus:outline-none focus:ring-2 
                                bg-white dark:bg-dark 
                                text-black dark:text-white 
                                focus:ring-blue-500 bg-inherit"
                >
                    <option value="serif" className="font-serif">Serif</option>
                    <option value="sans-serif" className="font-sans">Sans Serif</option>
                    <option value="monospace" className="font-mono">Monospace</option>
                    <option value="cursive" className="font-[cursive]">Cursive</option>
                </select>
            </div>}

            <div>
                <ThemeToggle/>
            </div>
        </div>
    </nav>
  )
}

export default NavBar