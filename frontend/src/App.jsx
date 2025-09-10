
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
<<<<<<< HEAD
import GameArt from "./Components/Academies/Game_Art/Temp"
import Head from "./Components/Academies/VFX/Head"
=======
import GameArtHead from "./Pages/Academies/Game_Art/GameArtHead";
import ConceptArtAllsections from "./Pages/Academies/Concept_Art/ConceptArtAllsections";
import GiftCertificates from "./Pages/GiftCertificates";
import Login from "./Pages/auth/Login"
import Registeration from "./Pages/auth/Registeration"
>>>>>>> c4c3588b1e8b025033d9e8d14e592d6e38dcd574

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
<<<<<<< HEAD
        <Route path="/courses" element={<Course />} />
=======
        
>>>>>>> c4c3588b1e8b025033d9e8d14e592d6e38dcd574
        <Route path="/academic-calendar" element={<AcademicCalendar />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/new" element={<NewBlog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/contact-us" element={<ContactUs />} />
<<<<<<< HEAD
      </Route>
      <Route path="/game-art" element={<GameArt />} />
      <Route path="/VFX" element={<Head/>} />
    </Routes>
  );
}

export default App;



=======
        <Route path="/courses" element={<Course/>} />
        <Route path="/programtracks" element={<ProgramTracks />} />
        <Route path="/game-art" element={<GameArtHead />} />
        <Route path="/concept-art" element={<ConceptArtAllsections />} />
        <Route path="/gift-certificates" element={<GiftCertificates />} />
    </Route>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registeration />} />
  </Routes>
);
}

export default App;
>>>>>>> c4c3588b1e8b025033d9e8d14e592d6e38dcd574
