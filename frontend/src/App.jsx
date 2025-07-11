import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home_page from "./Pages/Home_page";
import ConceptArt from "./Components/ConceptArt";
import BlogPage from "./Pages/BlogPage";
import BlogDetails from "./Pages/BlogDetails";
import Layout from "./Components/Layout";


//import AlumniTestimonials from "./Components/AlumniTestimonials";
  
function App() {
  return (
    <Routes>
      <Route path='/' element={<Layout />}>
        <Route index element={<Home_page />} />
        <Route path="/conceptart" element={<ConceptArt />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
      </Route>
    </Routes>
  );
}

export default App;
