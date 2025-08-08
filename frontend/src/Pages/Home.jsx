
import Footer from "../Components/Footer";
import AlumniTestimonials from "../Components/Home/AlumniTestimonials";
import LearnSection from "../Components/Home/LearnSection";
import FindYourPath from "../Components/FindYourPath";
import IndustryNews from "../Components/IndustryNews";
import CuratedTracks from "../Components/CuratedTracks";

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
