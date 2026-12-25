import React from 'react'
import styles from './header.module.css'
const Header = () => {
  return (
    <div className={styles.header}>
      <h1>Shreiyans</h1>
      {/* agar header kee andar bhii agar hamm classname btn kaa dakenge toh tab bhi yehh work nahi karegaa */}
      {/* yehh dekhegaa kya koi class banni hui haii kyaaa  agar btn usee hi karna haii header kee andar banaoo btn css */}
      {/* yaha pehh hamara kaam alag alag haii jabkii normal css maii hamm kuch bhi kahi pee bhi access karsakte haii
      // jabki yaha pehh naya haii  */}
      <button className={styles.btn}>Login</button>
    </div>
  )
}

export default Header
