import { Mail } from "lucide-react";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [showNav, setShowNav] = useState(true);

  useEffect(() => {
    let lastScroll = window.scrollY;

    const handleScroll = () => {
      const currentScroll = window.scrollY;

      // Glass effect
      setScrolled(currentScroll > 40);

      // Always show at the very top
      if (currentScroll < 20) {
        setShowNav(true);
      } else if (currentScroll > lastScroll) {
        // Scrolling down
        setShowNav(false);
      } else {
        // Scrolling up
        setShowNav(true);
      }

      lastScroll = currentScroll;
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`
        fixed inset-x-0 top-5 z-[9999]
        flex justify-center px-4
        transition-all duration-700
        ease-[cubic-bezier(.22,1,.36,1)]
        ${
          showNav
            ? "translate-y-0 opacity-100"
            : "-translate-y-24 opacity-0 pointer-events-none"
        }
      `}
    >
      <div className="flex items-center gap-3">
        {/* Navigation Pill */}
        <div
          className={`
            flex items-center justify-center
            gap-10
            w-[260px]
            h-[64px]
            rounded-full
            transition-all duration-500
            ${
              scrolled
                ? "bg-white/70 backdrop-blur-2xl border border-white/40 shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
                : "bg-transparent"
            }
          `}
        >
          <a href="#about" className="nav-link text-[17px] font-medium">
            About
          </a>

          <a href="#projects" className="nav-link text-[17px] font-medium">
            Work
          </a>

          <a
            href="/Harshika_Kolekar_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link text-[17px] font-medium"
          >
            CV
          </a>
        </div>

        {/* Mail Button */}
        <a
          href="mailto:kolekarharshika7@gmail.com"
          className="
            flex items-center justify-center
            w-14 h-14
            rounded-full
            bg-[var(--yellow)]
            shadow-lg
            transition-transform duration-300
            hover:scale-105
          "
        >
          <Mail size={22} color="white" strokeWidth={2} />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;