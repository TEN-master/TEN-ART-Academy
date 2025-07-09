import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home_page from "./Pages/Home_page";
import ConceptArt from "./Components/ConceptArt";
import BlogPage from "./Pages/BlogPage";
import BlogDetails from "./Pages/BlogDetails";

import React from "react";
//import AlumniTestimonials from "./Components/AlumniTestimonials";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home_page />} />
      <Route path="/conceptart" element={<ConceptArt />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blog/:slug" element={<BlogDetails />} />
    </Routes>
  );
}

export default App;
