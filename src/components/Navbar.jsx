import { Mail } from "lucide-react";
import { useEffect, useState } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav className="fixed inset-x-0 top-5 z-[9999] flex justify-center px-4">
  <div className="flex items-center gap-3">
    {/* White Glass Pill */}
   <div
  className={`
    flex
    items-center
    justify-center
    gap-10
    w-[260px]
    h-[64px]
    rounded-full
    transition-all
    duration-300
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

    {/* Yellow Button */}
    <a
      href="mailto:kolekarharshika7@gmail.com"
      className="
        flex items-center justify-center
        w-14 h-14
        rounded-full
        bg-[var(--yellow)]
       
        shadow-lg
        transition-transform
        duration-300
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