
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import Blog from "./Pages/Blog";
import NewBlog from "./Components/Blog/NewBlog";
// import BlogDetails from "./Pages/BlogDetails";
import Layout from "./Components/Layout";
import ContactUs from "./Pages/ContactUs";
import AcademicCalendar from "./Pages/AcademicCalendar";
import BlogDetails from "./Pages/BlogDetails";
import Course from "./Pages/Courses";
import ProgramTracks from "./Pages/ProgramTracks";
import GameArtHead from "./Pages/Academies/Game_Art/GameArtHead";
import ConceptArtAllsections from "./Pages/Academies/Concept_Art/ConceptArtAllsections";
import GiftCertificates from "./Pages/GiftCertificates";
import Login from "./Pages/auth/Login"
import Registeration from "./Pages/auth/Registeration"
import About from "./Pages/About";
import Refund from "./Pages/Refund";
import Tacks from "./Pages/Tacks";

// import Task from "./Components/All-Tracks/Task";
// import Head from "./Components/Academies/VFX/Head"




import Vfx from "./Pages/Academies/VFX/Vfx";
import { FAQ } from "./Pages/FAQ";
import Tution from "./Pages/Tution";
import Tuition_Comparsion from "./Pages/Tuition_Comparsion";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/courses" element={<Course />} />
        <Route path="/academic-calendar" element={<AcademicCalendar />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/new" element={<NewBlog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/VFX" element={<Vfx />} />
        <Route path="/courses" element={<Course />} />
        <Route path="/programtracks" element={<ProgramTracks />} />
        <Route path="/game-art" element={<GameArtHead />} />
        <Route path="/concept-art" element={<ConceptArtAllsections />} />
        <Route path="/gift-certificates" element={<GiftCertificates />} />
        <Route path="/financial" element={<Tution />} />
        <Route path="/financial_comparison" element={<Tuition_Comparsion />} />
       <Route path="/refund" element={<Refund/>}/>
       <Route path="/faq" element={<FAQ/>}/>

    </Route>
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Registeration />} />
        <Route path="/Tacks" element={<Tacks />} /> 
        <Route path="/signup" element={<Registeration />} />
        <Route path="/about" element={<About/>} />
  </Routes>
);
}

export default App;
