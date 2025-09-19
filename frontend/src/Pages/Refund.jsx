import React from "react";
import Rpolicy from "../Components/Refund/Rpolicy";
import Tpolicy from "../Components/Refund/Tpolicy";
import Hero from "../Components/Refund/Hero";
import GuidanceForm from "../Components/Refund/AdmissionGuidanceForm";
import AdmissionGuidanceForm from "../Components/Refund/AdmissionGuidanceForm";

const Refund = () => {
  return (
    <div className="relative">
      <Hero />

      {/* Content that scrolls under Hero */}
      <div className="relative z-10 bg-white">
        <Rpolicy />
        <Tpolicy />
        <div className="pt-5">
        <AdmissionGuidanceForm />

        </div>
      </div>
    </div>
  );
};

export default Refund;
