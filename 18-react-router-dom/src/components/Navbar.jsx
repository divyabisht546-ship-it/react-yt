import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    // tohh remove wapas see loadingg ek kaam karoo remove karoo iskoo anchor tag and use 
    // react dom kaa hi feature link
  return (
    <div>
        <div className='nav'>
     {/* abb isse reloading nahi hori haii  */}
        <Link to='/'>Home</Link>
        <Link to='/about'>About</Link>
        <Link to='/contact'>Contact</Link>
      </div>
    </div>
  )
}

export default Navbar
