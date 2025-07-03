import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './App.css'
import Home_page from './Pages/Home_page'
import ConceptArt from './Components/ConceptArt';

import React from "react";
//import AlumniTestimonials from "./Components/AlumniTestimonials";





function App() {

  

  return (
  
  
    <Routes>

            <Route path='/' element={<Home_page/>} />
            <Route path="/conceptart" element={<ConceptArt />} />
    </Routes> 
    
    
  )
}

export default App
