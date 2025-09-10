import { useState } from "react";
import AppsIcon from "@mui/icons-material/Apps";
import GridMenu from "./GridMenu"; // tumhara existing menu
import CloseIcon from "@mui/icons-material/Close";

function GridMenuWrapper() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* App Icon Toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="text-white hover:text-gray-300"
      >
        {open ? <CloseIcon /> : <AppsIcon />}
      </button>

      {/* Show GridMenu in fullscreen if open */}
      {open && (
        <GridMenu
          visible={open}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
}

export default GridMenuWrapper;



