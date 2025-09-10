
import { Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import Course from "./Components/Course";
import Blog from "./Pages/Blog";
import BlogDetails from "./Pages/BlogDetails";
import Layout from "./Components/Layout";
import ContactUs from "./Pages/ContactUs";
import AcademicCalendar from "./Pages/AcademicCalendar";
import ProgramTracks from "./Pages/ProgramTracks";
import GameArt from "./Components/Academies/Game_Art/Temp"
import Head from "./Components/Academies/VFX/Head"

// Components
import GameArtHead from "./Pages/Academies/Game_Art/GameArtHead";
import ConceptArtAllsections from "./Pages/Academies/VFX/ConceptArt/ConceptArtAllsections";
// ❗ Make sure you import ConceptArt if you really need it
// import ConceptArt from "./Pages/Academies/VFX/ConceptArt/ConceptArt";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/courses" element={<Course />} />
        <Route path="/academic-calendar" element={<AcademicCalendar />} />
        <Route path="/programtracks" element={<ProgramTracks />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/contact-us" element={<ContactUs />} />
      </Route>
      <Route path="/game-art" element={<GameArt />} />
      <Route path="/VFX" element={<Head/>} />
    </Routes>
  );
}

export default App;



