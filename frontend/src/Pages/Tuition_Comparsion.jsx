import React, { useRef } from "react";
import PaymentOptionsHero from "../Components/Tution/PaymentOptionsHero";
import AdmissionGuidanceForm from "../Components/Refund/AdmissionGuidanceForm";
import Navbar from "../Components/Tution/NavBar";
import EducationCostComponent from "../Components/Tution/EducationCostComponent";
import EducationCostChart from "../Components/Tution/EducationCostChart";
import DidYouKnow from "../Components/Tution/DidYouKnow";

const Tuition_Comparsion = () => {
  const admissionRef = useRef(null);

  const handleScroll = () => {
    admissionRef?.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
     <div className="sticky top-0 left-0 z-50 mt-15">
         <Navbar onHelpClick={handleScroll} />

     </div>
      <div className="">
        <PaymentOptionsHero />
      </div>
      <EducationCostComponent />
      <EducationCostChart />
      <DidYouKnow />

      <div ref={admissionRef}>
        <AdmissionGuidanceForm />
      </div>
    </div>
  );
};

export default Tuition_Comparsion;
