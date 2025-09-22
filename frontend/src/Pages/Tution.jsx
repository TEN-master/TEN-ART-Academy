import React, { useRef } from 'react';
import FinancialAidOptions from '../Components/Tution/FinancialAidOptions';
import AdmissionGuidanceForm from '../Components/Refund/AdmissionGuidanceForm';
import PaymentOptionsHero from '../Components/Tution/PaymentOptionsHero';
import Navbar from '../Components/Tution/NavBar';

const Tution = () => {
  const admissionRef = useRef(null);
   const handleScroll = () => {
    admissionRef?.current?.scrollIntoView({ behavior: "smooth" });
  };


  return (
    <div>
          <div className="sticky top-0 left-0 z-50 mt-15">
                 <Navbar onHelpClick={handleScroll} />
             </div>
             <PaymentOptionsHero />

      <div>
        <FinancialAidOptions />
        <div ref={admissionRef}>
          <AdmissionGuidanceForm />
        </div>
      </div>
    </div>
  );
};

export default Tution;
