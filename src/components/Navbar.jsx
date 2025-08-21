import React from 'react'
import { SiGoogletasks } from "react-icons/si";


const Navbar = () => {
    return (
        <nav className='flex justify-between bg-indigo-900 text-white py-2'>
            <div className="logo">
                <span className='font-bold text-2xl mx-8 flex items-center gap-2 text-yellow-400'>Taskify<SiGoogletasks className='inline-block align-middle text-green-500'/></span>
            </div>

            <ul className='flex gap-8 mx-9'>
                {/* <li className='cursor-pointer hover:font-semibold hover:bg-indigo-950 transition-all'>Home</li>
                <li className='cursor-pointer hover:font-semibold hover:bg-indigo-950 transition-all'>Your Tasks</li> */}
            </ul>
        </nav>
    )
}

export default Navbar
