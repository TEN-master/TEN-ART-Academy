import { useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // hamburger & close icons

export default function Navbar({ onHelpClick }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isTuition = location.pathname === "/financial";
  const isTuitionComparison = location.pathname === "/financial_comparison";

  return (
    <nav className="w-full bg-black/60 backdrop-blur-sm px-6 py-4 sticky top-0 z-50">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <span className="text-white font-bold text-lg">Tuition Aid</span>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={() => navigate("/financial")}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition 
              ${
                isTuition
                  ? "bg-white text-black shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/40"
              }`}
          >
            PAYMENT OPTIONS
          </button>

          <button
            onClick={() => navigate("/financial_comparison")}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition 
              ${
                isTuitionComparison
                  ? "bg-white text-black shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/40"
              }`}
          >
            TUITION COMPARISON
          </button>

          <button
            onClick={onHelpClick}
            className="bg-red-500 hover:bg-red-600 rounded-full text-white px-4 py-2 font-bold text-sm"
          >
            GET HELP
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="flex flex-col gap-3 mt-4 md:hidden">
          <button
            onClick={() => {
              navigate("/tuition");
              setIsOpen(false);
            }}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition 
              ${
                isTuition
                  ? "bg-white text-black shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/40"
              }`}
          >
            PAYMENT OPTIONS
          </button>

          <button
            onClick={() => {
              navigate("/tuition_comparison");
              setIsOpen(false);
            }}
            className={`rounded-md px-4 py-2 text-sm font-semibold transition 
              ${
                isTuitionComparison
                  ? "bg-white text-black shadow-lg"
                  : "bg-white/20 text-white hover:bg-white/40"
              }`}
          >
            TUITION COMPARISON
          </button>

          <button
            onClick={() => {
              onHelpClick();
              setIsOpen(false);
            }}
            className="bg-red-500 hover:bg-red-600 rounded-full text-white px-4 py-2 font-bold text-sm"
          >
            GET HELP
          </button>
        </div>
      )}
    </nav>
  );
}
