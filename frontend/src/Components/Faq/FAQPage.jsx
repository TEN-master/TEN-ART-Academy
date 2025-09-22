import React, { useState, useRef, useEffect } from "react";
import faqData from "./data/faqData";
import FAQItem from "./FAQItem";
import FaqHero from "./FaqHero";

const FAQPage = () => {
  const [activeTab, setActiveTab] = useState(faqData[0].title);
  const sectionRefs = useRef({});

  // Jab tab click ho to us section tak scroll karo
  const handleTabClick = (title) => {
    setActiveTab(title);
    if (sectionRefs.current[title]) {
      sectionRefs.current[title].scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  // Scroll hone par active tab update karna
  useEffect(() => {
    const handleScroll = () => {
      let current = activeTab;
      for (let section of faqData) {
        const element = sectionRefs.current[section.title];
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            current = section.title;
            break;
          }
        }
      }
      setActiveTab(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeTab]);

  return (
    <>
      {/* Hero Section */}
      <FaqHero />

      <div className="mx-auto w-3/4">
        {/* Main Heading */}
        <h1 className="text-xl md:text-2xl lg:text-4xl font-bold text-black text-center m-8">
          We’ve got the answers.
        </h1>

        {/* Scrollable Navbar */}
        <nav className="flex gap-2 items-center justify-center mx-auto py-2 rounded-full bg-stone-100 w-[90%] overflow-x-auto ">
          {faqData.map((section, index) => (
            <button
              key={index}
              onClick={() => handleTabClick(section.title)}
              className={`flex-shrink-0 px-3 py-1 rounded-full text-[10px] font-semibold transition  ${
                activeTab === section.title
                  ? "bg-white text-black"
                  : "hover:bg-white"
              }`}
            >
              {section.title.toUpperCase()}
            </button>
          ))}
        </nav>
      </div>

      {/* All Sections (Scrollable) */}
      <main className="max-w-4xl mx-auto px-4 py-10 space-y-12">
        {faqData.map((section, sectionIndex) => (
          <section
            key={sectionIndex}
            ref={(el) => (sectionRefs.current[section.title] = el)}
            className="mb-8 scroll-mt-24"
          >
            <h1 className="text-2xl font-bold text-gray-800 mb-6 uppercase">
              {section.title}
            </h1>
            <div className="space-y-3">
              {section.questions.map((q, qIndex) => (
                <FAQItem
                  key={`${sectionIndex}-${qIndex}`}
                  id={`${sectionIndex}-${qIndex}`}
                  question={q.question}
                  answer={q.answer}
                />
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
};

export default FAQPage;
