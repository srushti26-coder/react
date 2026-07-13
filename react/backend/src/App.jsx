import React from "react";
import {BrowserRouter , Routes, Route} from 'react-router-dom';
import Navbar from './Components/Navbar';
import Footer from './Components/Footer';
import Home from './Pages/Home';
import Product from './Pages/Product';

function App() {
  return (
    <BrowserRouter>
        <div >
          <Navbar />
          <main>
           <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Product />} />
           </Routes>
           <Footer/>
         
         </main>
       </div>
    </BrowserRouter>
  )
}
export default App;