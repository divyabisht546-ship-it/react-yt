import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <div>
      {/* likee a anchor tagg butt isse reloading nahi hoti haii */}
      <Link to='/product/men'>Men</Link>
      <Link to='/product/women'>Women</Link>
       <Outlet/>
    </div>
   
  )
}

export default Product
