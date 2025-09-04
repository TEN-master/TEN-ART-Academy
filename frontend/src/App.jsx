import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import Course from "./Components/Course";
import Blog from "./Pages/Blog";
import BlogDetails from "./Pages/BlogDetails";
import Layout from "./Components/Layout";
import ContactUs from "./Pages/ContactUs";
import AcademicCalendar from "./Pages/AcademicCalendar";
import ProgramTracks from "./Pages/ProgramTracks";
import GameArtHead from "./Pages/Academies/Game_Art/GameArtHead";
import Head from "./Components/Academies/VFX/Head";
import ConceptArtAllsections from "./Pages/Academies/VFX/ConceptArt/ConceptArtAllsections";
import Login from "./Pages/auth/Login";
import Registeration from "./Pages/auth/Registeration";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
       
        <Route path="/courses" element={<Course/>} />
        <Route path="/academic-calendar" element={<AcademicCalendar />} />
        <Route path="/programtracks" element={<ProgramTracks />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/game-art" element={<Head />} />
      </Route>
      <Route path="/concept-art" element={<ConceptArtAllsections/>} />
       <Route path="/login" element={<Login />} />
       <Route path="/register" element={<Registeration />} />
    </Routes>
  );
}  

export default App;
