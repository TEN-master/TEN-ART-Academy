import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./Pages/Home";
import ConceptArt from "./Components/ConceptArt";
import Blog from "./Pages/Blog";
import NewBlog from "./Components/Blog/NewBlog";
// import BlogDetails from "./Pages/BlogDetails";
import Layout from "./Components/Layout";
import ContactUs from "./Pages/ContactUs";
import AcademicCalendar from "./Pages/AcademicCalendar";
import BlogDetails from "./Pages/BlogDetails";


function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/conceptart" element={<ConceptArt />} />
        <Route path="/academic-calendar" element={<AcademicCalendar />} />

  <Route path="/blog" element={<Blog />} />
  <Route path="/blog/new" element={<NewBlog />} />
  <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/contact-us" element={<ContactUs />} />
      </Route>
    </Routes>
  );
}

export default App;