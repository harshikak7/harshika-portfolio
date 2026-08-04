import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { motion } from "framer-motion";

import heroimg1 from "../assets/images/heroimg1.png";
import heroimg2 from "../assets/images/heroimg2.png";
import heroimg3 from "../assets/images/heroimg3.png";
import heroimg4 from "../assets/images/heroimg4.png";

gsap.registerPlugin(Draggable);

const images = [
  {
    id: 1,
    src: heroimg1,
    className:
      "top-[13%] left-[6%] w-[120px] rotate-[-18deg] sm:w-[145px] lg:top-[16%] lg:left-[10%] lg:w-[200px]",
  },

  {
    id: 2,
    src: heroimg2,
    className:
      "top-[13%] right-[6%] w-[120px] rotate-[16deg] sm:w-[145px] lg:top-[16%] lg:right-[10%] lg:w-[210px]",
  },

  {
    id: 3,
    src: heroimg3,
    className:
      "bottom-[10%] left-[10%] w-[105px] rotate-[10deg] sm:w-[130px] lg:bottom-[10%] lg:left-[14%] lg:w-[175px]",
  },

  {
    id: 4,
    src: heroimg4,
    className:
      "bottom-[10%] right-[10%] w-[105px] rotate-[-12deg] sm:w-[130px] lg:bottom-[10%] lg:right-[14%] lg:w-[175px]",
  },
];

const HeroImages = () => {
  const cardsRef = useRef([]);

  useGSAP(() => {
    cardsRef.current.forEach((card, index) => {
      const fromVars = {
        opacity: 0,
        scale: 0.7,
        duration: 1.2,
        ease: "power4.out",
      };

      switch (index) {
        case 0:
          fromVars.x = -600;
          fromVars.rotate = -40;
          break;

        case 1:
          fromVars.x = -500;
          fromVars.y = 250;
          fromVars.rotate = 25;
          break;

        case 2:
          fromVars.x = 600;
          fromVars.rotate = 40;
          break;

        case 3:
          fromVars.x = 500;
          fromVars.y = 250;
          fromVars.rotate = -25;
          break;

        default:
          break;
      }

      gsap.from(card, fromVars);
    });

    // Draggable.create(cardsRef.current, {
    //   type: "x,y",

    //   onPress() {
    //     gsap.set(this.target, {
    //       zIndex: 100,
    //       cursor: "grabbing",
    //     });
    //   },

    //   onRelease() {
    //     gsap.set(this.target, {
    //       cursor: "grab",
    //     });
    //   },
    // });
  });

  return (
    <div className="absolute inset-0 overflow-hidden z-0">
      {images.map((image, index) => (
        <motion.div
          key={image.id}
          ref={(el) => (cardsRef.current[index] = el)}
          drag
          dragMomentum={false}
          whileDrag={{
            scale: 1.05,
            zIndex: 100,
          }}
          className={`absolute ${image.className} cursor-grab`}
        >
          <img
            src={image.src}
            alt=""
            draggable={false}
            className="w-full h-auto rounded-3xl shadow-xl select-none pointer-events-none"
          />
        </motion.div>
      ))}
    </div>
  );
};

export default HeroImages;