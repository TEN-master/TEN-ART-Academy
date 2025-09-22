import { useState } from "react";
import { Plus, Minus } from "lucide-react"; // lucide-react icons

// Reusable FAQ item component
export default function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b py-4">
      <button
        className="flex justify-between items-center w-full text-left"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`text-lg font-medium ${isOpen ? "text-black font-bold" : "text-gray-800"}`}>
          {question}
        </span>
        {isOpen ? <Minus size={20} /> : <Plus size={20} />}
      </button>
      {isOpen && (
        <p className="mt-2 text-gray-600 text-base leading-relaxed">
          {answer}
        </p>
      )}
    </div>
  );
}
