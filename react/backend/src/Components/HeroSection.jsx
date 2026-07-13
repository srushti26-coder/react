import React from 'react'
import { Link } from 'react-router-dom'

function HeroSection() {
  return (
    <section style={style.hero}>
      <div style={style.overlay}>
        <h1 style={style.heading}>Welcome to Fakestore</h1>
        <p style={style.para}>Shop the products</p>
        <Link to="/products" style={style.button}>Shop Now</Link>
      </div>
    </section>
  )
}

const style = {
  hero: {
    backgroundImage:"url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShfeyuIOGppEKcebfDcavk-ud26RknrdrO7XvH_rbFsw&s=10')",
    width: "100%",
    height: "100vh",
    backgroundRepeat: "no-repeat",
    backgroundposition: "center",
    backgroundSize: "cover",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  overlay: {
    width: "100%",
    height: "100%",
    display: "flex",
    justifyContent: "center",
    flexDirection: "column",
    alignItems: "center",
    
  },
  heading: {
    color: "white",
    fontSize: "4rem",

  },
  para: {
    color: "white",
    fontSize: "3.5rem",
    margintop: "10px",
    
  },
  button: {
    display: "inline-block",
    background: "blue",
    marginTop: "20px",
    padding: "10px 20px",
    color: "white",
    textDecoration: "none",
    borderRadius: "10px",
  }

}
export default HeroSection