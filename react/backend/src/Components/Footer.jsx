import React from 'react'

function Footer() {
  return (
    <footer style={style.footer}>
        <p> 2024 Fakestore. All rights reserved.</p>  
    </footer>
  )
}

const style = {
    footer: {
        textAlign: "center",
        padding:"20px",
        background: "gray",
        color: "black",
        height: "5vh",

    }
}
export default Footer