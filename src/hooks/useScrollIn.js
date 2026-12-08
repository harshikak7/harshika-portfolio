import { useScroll, useTransform } from "framer-motion";

// Scroll-in effect shared by project and client cards: as the element's top
// travels from the bottom of the viewport to its centre, it eases from
// slightly smaller, lower and faded to its resting state.
const useScrollIn = (ref) => {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start center"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.7, 1]);

  return { scale, y, opacity };
};

export default useScrollIn;
