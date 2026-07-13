import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav style={styles.nav}>
        <h1>Fake store</h1>
        <div style={styles.links}>
            <Link to="/"  style={styles.link}>Home</Link>
            <Link to="/products" style={styles.link}>Products</Link>
        </div>
        
    </nav>
  )
}
const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '15px 40px',
        background: 'gray',
        color: 'white',
    },
    links:{display: 'flex', gap: '20px'},
    link:{ textDecoration: 'none', color: 'black',fontweight: "500"},


}
export default Navbar