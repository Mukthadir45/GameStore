import { useState } from 'react'
import NavBar from './Components/NavBar'
import Home from './Pages/Home'
import Library from './Pages/Library';
import About from './Pages/About';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css"
import GameDetails from './Pages/GameDetails';
import Footer from './Components/Footer';
import ScrollToTop from './Components/ScrollToTop';
import Payment from './Pages/Payment';


function App() {
  

  return (
    <>
     <Router>
      <ScrollToTop/>
        <NavBar/>
        <Routes>
           
           <Route 
            path='/'
            element={<Home/>}
            />

            <Route
            path='/library'
            element={<Library/>}
            />

            <Route
            path='/about'
            element={<About/>}
            />

            <Route
             path="/game/:id" 
            element={<GameDetails />}
             />

              <Route 
              path="/payment/:id" 
              element={<Payment />} 
              />

        </Routes>
        <Footer/>
     </Router>

    </>
  )
}

export default App
