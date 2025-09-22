import { useLocation } from "react-router-dom";

export default function PaymentOptionsHero() {
  const location = useLocation();

  const isTuition = location.pathname === "/financial";
  const isTuitionComparison = location.pathname === "/financial_comparison";

  return (
    <div className="relative h-screen w-full bg-gradient-to-b from-slate-300 to-slate-500">
      {/* Hero Content */}
      {isTuition && (
        <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
          <h1 className="text-white text-6xl font-bold drop-shadow-lg mb-3">
            Payment Options
          </h1>
          <p className="text-white text-lg drop-shadow mb-2">
            Learn more about your financial aid options
          </p>
        </div>
      )}

      {isTuitionComparison && (
        <div className="relative z-10 flex flex-col items-center justify-center text-center h-full">
          <h1 className="text-white text-6xl font-bold drop-shadow-lg mb-3">
            Tuition Comparison
          </h1>
          <p className="text-white text-lg drop-shadow mb-2">
            The true value of art education
          </p>
        </div>
      )}
    </div>
  );
}
