import React from 'react'
import styles from './Header.module.css'
const Header = () => {
  return (
    <div className={styles.header}>
      <h3>Welcome to React JS</h3>
      <button>Login</button>
    </div>
  )
}

export default Header
