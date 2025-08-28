import { useState } from "react";

function Button() {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const baseStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Poppins, Arial, sans-serif",
    fontSize: "16px",
    fontWeight: 500,
    height: "40px",
    lineHeight: 1.48,
    paddingLeft: "16px",
    paddingRight: "16px",
    textTransform: "uppercase",
    color: "#fff",
    border: "0",
    backgroundColor: "transparent",
    backgroundImage: "linear-gradient(-45deg, transparent 12px, #df22e8 0, #df22e8 calc(100% - 12px), transparent calc(100% - 12px), transparent)",
    gap: "4px",
    position: "relative",
    margin: "8px",
    zIndex: 1,
    transition: "all 0.15s cubic-bezier(.4,0,.2,1) 0.15s",
    cursor: "pointer",
  };

  // Change background on hover or focus
  const hoverStyle = hovered
    ? { backgroundImage: "linear-gradient(-45deg, transparent 12px, #ab2ab1 0, #ab2ab1 calc(100% - 12px), transparent calc(100% - 12px), transparent)" }
    : {};

  const focusStyle = focused
    ? { backgroundImage: "linear-gradient(-45deg, transparent 12px, #98269e 0, #98269e calc(100% - 12px), transparent calc(100% - 12px), transparent)" }
    : {};

  const combinedStyle = { ...baseStyle, ...hoverStyle, ...focusStyle };

  return (
    <div className="flex gap-1 justify-center mt-3 lg:mt-4">
      <a
        href="/courses"
        style={combinedStyle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      >
        View Courses
      </a>
    </div>
  );
}

export default Button;

// function Button() {
//   return (
//     <div className="flex gap-1 justify-center mt-3 lg:mt-4 relative">
//       <a
//         href="/courses"
//         className="relative inline-flex items-center justify-center font-Poppins text-[16px] font-medium h-10 px-4 uppercase text-white gap-1 m-2 z-10
//                    bg-gradient-to-br from-transparent via-[#df22e8] to-transparent
//                    transition-all duration-150 ease-in-out"
//       >
//         View Courses
//         {/* Top-right corner */}
//         <span className="absolute top-[-8px] right-[-8px] w-6 h-6 bg-[#df22e8] clip-[polygon(0_0,100%_0,100%_100%,90%_100%,90%_10%,0_10%)] pointer-events-none"></span>
//         {/* Bottom-left corner */}
//         <span className="absolute bottom-[-8px] left-[-8px] w-6 h-6 bg-[#df22e8] clip-[polygon(10%_0,10%_90%,100%_90%,100%_100%,0_100%,0_0)] pointer-events-none"></span>
//       </a>
//     </div>
//   );
// }

// export default Button;

