import React from "react";
import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import clientData from "../../data/clientData";

const EASE = [0.22, 1, 0.36, 1];

const ClientCard = ({ client, reduceMotion }) => {
  const card = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0.3 : 0.7, ease: EASE },
    },
  };

  return (
    <motion.a
      href={client.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${client.title}, open live site in a new tab`}
      variants={card}
      // Hover only fires for mouse/pen, never touch.
      whileHover={reduceMotion ? undefined : { y: -6, transition: { duration: 0.35, ease: EASE } }}
      style={{ backgroundColor: client.tint }}
      className="
        group
        flex
        flex-col
        rounded-[36px]
        p-5
        sm:p-6
        lg:p-7
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[var(--text)]
      "
    >
      {/* Screenshot: 16:9 below lg, 16:10 from lg; the card's height follows its content */}
      <div className="relative aspect-[16/9] shrink-0 overflow-hidden lg:aspect-[16/10] rounded-3xl border border-black/10 bg-white shadow-[0_18px_50px_rgba(0,0,0,.10)]">
        <img
          src={client.image}
          alt={client.alt}
          loading="lazy"
          draggable={false}
          style={{ objectPosition: client.imagePosition ?? "center top" }}
          className="
            h-full
            w-full
            object-cover
            motion-safe:transition-transform
            motion-safe:duration-[1200ms]
            motion-safe:ease-out
            motion-safe:group-hover:scale-[1.03]
          "
        />
      </div>

      {/* Caption */}
      <div className="flex shrink-0 items-start justify-between gap-4 px-1 pt-3">
        <div className="min-w-0">
          <h3 className="text-balance text-2xl font-semibold italic leading-[1.15] lg:text-3xl">
            {client.title}
          </h3>

          <p className="mt-3 line-clamp-1 text-sm leading-6 text-black/65 sm:text-base">
            {client.summary ?? client.description}
          </p>

          <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-xs text-black/45 sm:text-sm">
            {client.stack.map((tech, index) => (
              <React.Fragment key={tech}>
                <span>{tech}</span>
                {index !== client.stack.length - 1 && <span>•</span>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <span
          aria-hidden="true"
          className="
            flex
            h-10
            w-10
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            border-black/15
            transition-colors
            duration-300
            group-hover:border-[var(--text)]
            group-hover:bg-[var(--text)]
            group-hover:text-white
          "
        >
          <ArrowUpRight
            size={18}
            className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:rotate-45"
          />
        </span>
      </div>
    </motion.a>
  );
};

const ClientWork = () => {
  const reduceMotion = useReducedMotion();

  const grid = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15 } },
  };

  return (
    <section id="client-work" className="bg-[var(--bg)] py-6 md:py-8">
      {/* Heading */}
      <div className="mb-8 text-center md:mb-10">
        <h2 className="text-6xl md:text-7xl font-bold italic">
          Client Works
        </h2>

        <p className="mt-3 text-lg md:text-xl text-black/60">
          (real clients, real briefs)
        </p>
      </div>

      {/* Cards: fade up one after another when the grid scrolls into view */}
      <motion.div
        variants={grid}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="mx-auto grid w-full max-w-[1350px] grid-cols-1 gap-6 px-8 lg:grid-cols-2 lg:px-12"
      >
        {clientData.map((client) => (
          <ClientCard key={client.id} client={client} reduceMotion={reduceMotion} />
        ))}
      </motion.div>
    </section>
  );
};

export default ClientWork;
