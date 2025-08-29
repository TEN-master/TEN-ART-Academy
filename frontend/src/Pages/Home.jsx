
import Footer from "../Components/Footer";
import AlumniTestimonials from "../Components/Home/AlumniTestimonials";
import LearnSection from "../Components/Home/LearnSection";
import FindYourPath from "../Components/Home/FindYourPath";
import IndustryNews from "../Components/Home/IndustryNews";
import CuratedTracks from "../Components/Home/CuratedTracks";
import { Link } from "react-router-dom";


function Home_page() {
  return (
    <div>
      <LearnSection />
      <FindYourPath />
      <IndustryNews/>
      <AlumniTestimonials />
      <CuratedTracks /> 
    </div>
  );
}

export default Home_page;
