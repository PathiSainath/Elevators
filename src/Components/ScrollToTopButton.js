import React, { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react"; // up-arrow icon

function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  // Show button when scrolling down
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top smoothly
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {isVisible && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-5 z-50 bg-red-600 hover:bg-black text-white rounded-full w-10 h-10 flex items-center justify-center shadow-md transition-all duration-300 ease-in-out"
          aria-label="Scroll to top"
        >
          <ChevronUp size={20} strokeWidth={3} />
        </button>
      )}
    </>
  );
}

export default ScrollToTopButton;
