import { useEffect, useState } from "react";
import { Hand } from "lucide-react";

const Cursor = () => {
  const [visible, setVisible] = useState(false);
  const [isDrag, setIsDrag] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const cursor = document.getElementById("cursor");

      if (!cursor) return;

      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;

      setVisible(true);

      const target = e.target.closest("[data-cursor]");

      setIsDrag(target?.dataset.cursor === "drag");
    };

    const handleMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      id="cursor"
      className={`
        fixed
        z-[99999]
        pointer-events-none

        hidden
        md:flex

        -translate-x-1/2
        -translate-y-1/2

        transition-opacity
        duration-200
        ease-out

        ${visible && isDrag ? "opacity-100" : "opacity-0"}
      `}
    >
     <div
  className="
    flex
    items-center
    justify-center
    gap-2

    w-[100px]
    h-[48px]

    rounded-full

    bg-[#9BD5FF]

    text-black

    shadow-[0_6px_18px_rgba(0,0,0,0.08)]

    transition-transform
    duration-200
  "
>
  <span
    className="
      text-[15px]
      font-medium
      tracking-tight
    "
  >
    Drag
  </span>

  <Hand
    size={17}
    strokeWidth={2}
    className="rotate-[-10deg]"
  />
</div>
    </div>
  );
};

export default Cursor;