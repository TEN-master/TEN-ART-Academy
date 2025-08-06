import Footer from '../Components/Footer';

import AlumniTestimonials from "../Components/AlumniTestimonials";
import ConceptArt from '../Components/ConceptArt';
import CuratedTracks from '../Components/CuratedTracks';


const HomePage = () => {
  return (
    <>
      {/* This assumes 'Home' is the initial landing section of your page */}
      <Home />
      {/* The CuratedTracks section you recently added */}
      <CuratedTracks />
      {/* Other sections of your home page */}
      <ConceptArt />
      <AlumniTestimonials />
      {/* The Footer component */}
      <Footer />
    </>
  );
};
