import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import HeroImages from "./HeroImages";
import SayHello from "./SayHello";

const Hero = () => {
  const curveRef = useRef(null);
  const title1Ref = useRef(null);
  const title2Ref = useRef(null);
  const descRef = useRef(null);
  const buttonRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    tl.from(curveRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.5,
    })
      .from(
        title1Ref.current,
        {
          opacity: 0,
          y: 60,
          duration: 0.7,
        },
        "-=0.2"
      )
      .from(
        title2Ref.current,
        {
          opacity: 0,
          y: 60,
          duration: 0.7,
        },
        "-=0.5"
      )
      .from(
        descRef.current,
        {
          opacity: 0,
          y: 25,
          duration: 0.5,
        },
        "-=0.35"
      )
      .fromTo(
        buttonRef.current,
        {
          opacity: 0,
          scale: 0.8,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.45,
          ease: "back.out(1.7)",
          clearProps: "all",
        },
        "-=0.25"
      );
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden flex items-center justify-center bg-[var(--bg)]">
      <HeroImages />

      <div className="relative z-50 flex flex-col items-center text-center px-6 pt-24 md:pt-28 lg:pt-0 gap-4">
        {/* Curved Text */}
        <svg
          ref={curveRef}
          viewBox="0 0 260 90"
          className="w-40 sm:w-48 lg:w-60 h-auto"
        >
          <path id="curve" d="M30,70 Q130,5 230,70" fill="transparent" />

          <text fontSize="18" fill="#111" fontFamily="Satoshi">
            <textPath href="#curve" startOffset="50%" textAnchor="middle">
              This is Harshika
            </textPath>
          </text>
        </svg>

        <div className="leading-none">
          <h1
            ref={title1Ref}
            className="font-bold text-5xl sm:text-6xl md:text-7xl lg:text-6xl"
          >
            Product &
          </h1>

          <h1
            ref={title2Ref}
            className="font-bold italic text-5xl sm:text-6xl md:text-7xl lg:text-6xl"
          >
            Frontend Engineer
          </h1>
        </div>

        <p ref={descRef} className="max-w-xl text-base sm:text-lg lg:text-xl">
          I design and build interfaces myself.
        </p>

        <SayHello
  ref={buttonRef}
  className="
    bg-[var(--blue)]
    text-white
    mt-4
    h-10
    w-36
    rounded-full
    transition-all hover:bg-blue-700
    duration-300
  "
>
  say hello!...
</SayHello>
      </div>
    </section>
  );
};

export default Hero;