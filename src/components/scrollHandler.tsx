"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollHandler() {
  const pathname = usePathname(); // Detect route changes

  useEffect(() => {
    const scrollToSection = (hash: string | null) => {
      if (hash) {
        const target = document.querySelector(hash);
        if (target) {
          const navbarHeight = 100; // Adjust for your navbar height
          const targetPosition =
            target.getBoundingClientRect().top + window.scrollY - navbarHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });

        }
      }
    };

    // Run on page load (when refreshing or directly accessing a hash)
    scrollToSection(window.location.hash);

    // Listen for internal navigation
    const handleClick = (event: Event) => {
      const target = event.target as HTMLAnchorElement;
      if (target.tagName === "A" && target.hash) {
        event.preventDefault(); // Prevent default jump
        history.pushState(null, "", target.hash); // Update URL
        scrollToSection(target.hash);
      }
    };

    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [pathname]); // Runs when the route changes

  return null;
}
