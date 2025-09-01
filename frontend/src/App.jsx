import {Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import ConceptArt from "./Components/ConceptArt";
import Blog from "./Pages/Blog";
import BlogDetails from "./Pages/BlogDetails";
import Layout from "./Components/Layout";
import ContactUs from "./Pages/ContactUs";
import AcademicCalendar from "./Pages/AcademicCalendar";

import ProgramTracks from "./Pages/ProgramTracks";
// import GameArtHead from "./Components/Academies/Game_Art/gameArtHead";
import Head from "./Components/Academies/VFX/Head";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/academic-calendar" element={<AcademicCalendar />} />
        <Route path="/programtracks" element={<ProgramTracks />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/game-art" element={<Head/>}/>

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/contact-us" element={<ContactUs />} />
      </Route>
       <Route path="conceptart" element={<ConceptArt />} />
    </Routes>
  );
}

export default App;


