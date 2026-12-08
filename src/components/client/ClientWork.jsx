import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import clientData from "../../data/clientData";
import useScrollIn from "../../hooks/useScrollIn";

const ClientCard = ({ client }) => {
  const ref = useRef(null);
  const { scale, y, opacity } = useScrollIn(ref);

  return (
    <motion.div ref={ref} style={{ scale, y, opacity }} className="h-full">
      <article className="flex h-full flex-col overflow-hidden rounded-[36px] bg-white px-8 pt-14 pb-0 sm:px-12 lg:px-16">
        <h3 className="text-4xl font-semibold italic leading-[1.05] lg:text-5xl">
          {client.title}
        </h3>

        <p className="mt-2 text-base leading-8 text-black/65">
          {client.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2 text-sm text-black/45">
          {client.stack.map((tech, index) => (
            <React.Fragment key={tech}>
              <span>{tech}</span>
              {index !== client.stack.length - 1 && <span>•</span>}
            </React.Fragment>
          ))}
        </div>

        {client.live && (
          <a
            href={client.live}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-6 flex w-fit items-center gap-2 whitespace-nowrap text-base font-medium"
          >
            Live
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        )}

        {/* Image: pushed to the bottom, edge to edge like the project galleries */}
        <div className="mt-auto -mx-8 px-1 pt-10 pb-6 sm:-mx-12 lg:-mx-16">
          <img
            src={client.image}
            alt={client.alt}
            loading="lazy"
            draggable={false}
            className="
              aspect-[2/1]
              w-full
              rounded-3xl
              object-cover
              object-top
              shadow-[0_18px_50px_rgba(0,0,0,.10)]
            "
          />
        </div>
      </article>
    </motion.div>
  );
};

const ClientWork = () => {
  return (
    <section id="client-work" className="bg-[var(--bg)] py-10">
      {/* Heading */}
      <div className="mb-16 text-center">
        <h2 className="text-6xl md:text-7xl font-bold italic">
          Client Works
        </h2>

        <p className="mt-3 text-lg md:text-xl text-black/60">
          (real clients, real briefs)
        </p>
      </div>

      {/* Cards */}
      <div className="mx-auto grid w-full max-w-[1350px] grid-cols-1 gap-8 px-8 lg:grid-cols-2 lg:px-12">
        {clientData.map((client) => (
          <ClientCard key={client.id} client={client} />
        ))}
      </div>
    </section>
  );
};

export default ClientWork;
