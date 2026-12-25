import React, { useContext } from 'react'
import Nav2 from './Nav2'
import { ThemeDataContext } from '../context/Themecontext'

const Navbar = () => {

  const data = useContext(ThemeDataContext);

  return (
    <div className='nav'>
      <Nav2 />
      <h2>{data}</h2>
    </div>
  )
}

export default Navbar