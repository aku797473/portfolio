import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";

export default function Navbar() {
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const [open, setOpen] = useState(false);

  const links = ["Home", "About", "Projects", "Contact"];

  // Navbar animation
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(navRef.current, {
        y: -80,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      gsap.set(menuRef.current, { height: 0, opacity: 0 });
    });
    return () => ctx.revert();
  }, []);

  // Mobile menu open/close animation
  useLayoutEffect(() => {
    if (!menuRef.current) return;

    if (open) {
      gsap.to(menuRef.current, {
        height: "auto",
        opacity: 1,
        duration: 0.4,
        ease: "power3.out",
      });
    } else {
      gsap.to(menuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.3,
        ease: "power3.inOut",
      });
    }
  }, [open]);

  // Smooth scroll
  const scrollToSection = (id) => {
    const element = document.getElementById(id.toLowerCase());
    if (!element) return;

    const navbarHeight = navRef.current.offsetHeight;
    const yOffset = -navbarHeight - 16;
    const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;

    window.scrollTo({ top: y, behavior: "smooth" });
    setOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-[9999]">
      <nav
        ref={navRef}
        className=" h-25 bg-gradient-to-r from-green-600 via-orange-500 to-blue-600 border-b border-orange-400/30 shadow-lg"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 sm:py-5 md:py-6 flex justify-between items-center">
          {/* Logo */}
          <h1
            className="text-xl sm:text-2xl md:text-3xl font-bold text-white cursor-pointer tracking-wide"
            onClick={() => scrollToSection("Home")}
          >
            Amit Kumar Mishra<span className="text-yellow-300">.</span>
          </h1>

          {/* Desktop links */}
          <ul className="hidden md:flex gap-6 lg:gap-10 text-orange-100 font-medium">
            {links.map((l) => (
              <li
                key={l}
                onClick={() => scrollToSection(l)}
                className="cursor-pointer hover:text-white transition relative
                  after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px]
                  after:bg-yellow-300 after:transition-all after:duration-300 hover:after:w-full"
              >
                {l}
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white text-3xl"
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          ref={menuRef}
          className="md:hidden overflow-hidden bg-orange-600 border-t border-orange-400/30"
        >
          <ul className="flex flex-col px-6 py-4 sm:py-6 space-y-4 sm:space-y-6 text-orange-100 text-base sm:text-lg">
            {links.map((l) => (
              <li
                key={l}
                onClick={() => scrollToSection(l)}
                className="hover:text-yellow-300 transition cursor-pointer"
              >
                {l}
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
