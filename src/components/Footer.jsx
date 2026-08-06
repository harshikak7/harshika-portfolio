import React, { useState } from "react";

const Footer = () => {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !message.trim()) {
      return;
    }

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(`Hi Harshika,\n\n${message}\n\n— ${name}`);

    window.location.href = `mailto:yourmail@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      id="contact"
      className="
        relative
        min-h-screen
        bg-[#F7F5F0]
        text-[#111]
        px-6
        md:px-10
        lg:px-12
        pt-8
        pb-8
        flex
        flex-col
      "
    >
      {/* ================= HEADING ================= */}

      {/* Heading */}
      <div className="mb-0 text-center">
        <h2 className="text-6xl md:text-7xl font-bold italic">Wanna Collab?</h2>

        <p className="mt-3 text-lg md:text-xl text-black/60">
          to build powerful product
        </p>
      </div>
      {/* ================= CONTACT CARD ================= */}

      <form
        onSubmit={handleSubmit}
        className="
          relative
          w-full
          max-w-[760px]
          mx-auto
          mt-20
          md:mt-16

          min-h-[300px]
          md:min-h-[330px]

          bg-white
          rounded-[22px]

          px-8
          py-12
          md:px-14
          md:py-12

          shadow-[0_10px_35px_rgba(0,0,0,0.035)]

          rotate-[-1.5deg]

          transition-transform
          duration-500
          hover:rotate-[-0.5deg]
        "
      >
        {/* PIN */}

        <div
          className="
            absolute
            left-1/2
            -translate-x-1/2
            -top-5

            w-9
            h-9

            rounded-full

            bg-[#D77C7C]

            shadow-[0_3px_8px_rgba(0,0,0,.12)]
          "
        />

        {/* CARD CONTENT */}

        <div
          className="
    relative
    rotate-[1.5deg]
    h-full
    flex
    flex-col
    px-2
    md:px-5
  "
        >
          {/* Greeting */}

          <p
            className="
      text-lg
      md:text-lg
      font-medium
      mb-5
    "
          >
            Hi HK,
          </p>

          {/* Main message */}

          <div
            className="
      text-base
      md:text-lg
      lg:text-[18px]
      leading-[1.6]
      text-neutral-900
    "
          >
            <p>
              I’m{" "}
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="{ your name }"
                className="
          inline-block
          w-[135px]
          md:w-[175px]

          bg-transparent

          border-b
          border-neutral-400

          outline-none

          px-1
          pb-0.5

          placeholder:text-neutral-400

          focus:border-black

          transition-colors
        "
              />
              .
            </p>

            <p className="mt-1">
              I have a project brewing & I’d love to{" "}
              <span className="italic text-neutral-500">
                make something good.
              </span>
            </p>

            <p className="mt-1">
              You can find me at{" "}
              <input
                type="email"
                placeholder="{ your email }"
                className="
          inline-block

          w-[155px]
          md:w-[260px]

          bg-transparent

          border-b
          border-neutral-400

          outline-none

          px-1
          pb-0.5

          placeholder:text-neutral-400

          focus:border-black

          transition-colors
        "
              />
            </p>
          </div>

          {/* Message */}

          <div className="relative mt-6">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me a little about it..."
              rows={2}
              className="
        w-full

        resize-none

        bg-transparent

        border-b
        border-neutral-300

        outline-none

        text-sm
        md:text-base

        leading-relaxed

        placeholder:text-neutral-400

        focus:border-black

        transition-colors
      "
            />

            <span
              className="
        absolute
        right-0
        bottom-2

        text-[9px]
        uppercase
        tracking-[0.15em]

        text-neutral-400

        pointer-events-none
      "
            >
              your idea →
            </span>
          </div>

          {/* Button */}

          <div className="flex justify-end mt-6">
            <button
              type="submit"
              className="
        group

        bg-[#0877E8]
        hover:bg-[#0069D9]

        text-white

        rounded-full

        px-5
        md:px-6
        py-2.5

        text-xs
        md:text-sm

        flex
        items-center
        gap-3

        transition-all
        duration-300

        hover:scale-[1.03]
      "
            >
              <span>send it</span>

              <span
                className="
          text-base

          transition-transform
          duration-300

          group-hover:translate-x-1
        "
              >
                →
              </span>
            </button>
          </div>
        </div>
      </form>

      {/* ================= SOCIAL ICONS ================= */}

      <div
        className="
          flex
          items-center
          justify-center
          gap-7
          md:gap-10

          mt-10
          md:mt-10
        "
      >
        {/* LINKEDIN */}

        <a
          href="https://www.linkedin.com/in/harshika20/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="group"
        >
          <div
            className="
              w-9
              h-9
              md:w-10
              md:h-10

              rounded-lg

              flex
              items-center
              justify-center

              transition-all
              duration-300

              group-hover:-translate-y-1
              group-hover:scale-110
            "
          >
            <img
              src="/icons/LinkedIn.svg"
              alt="LinkedIn"
              className="w-full h-full object-contain"
            />
          </div>
        </a>

        {/* BEHANCE */}

        <a
          href="https://www.behance.net/harshikakolekar"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Behance"
          className="group"
        >
          <div
            className="
              w-9
              h-9
              md:w-10
              md:h-10

              flex
              items-center
              justify-center

              transition-all
              duration-300

              group-hover:-translate-y-1
              group-hover:scale-110
            "
          >
            <img
              src="/icons/Behance.svg"
              alt="Behance"
              className="w-full h-full object-contain"
            />
          </div>
        </a>

        {/* GITHUB */}

        <a
          href="https://github.com/harshikak7"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="group"
        >
          <div
            className="
              w-9
              h-9
              md:w-10
              md:h-10

              flex
              items-center
              justify-center

              transition-all
              duration-300

              group-hover:-translate-y-1
              group-hover:scale-110
            "
          >
            <img
              src="/icons/GitHub.svg"
              alt="GitHub"
              className="w-full h-full object-contain"
            />
          </div>
        </a>

        {/* INSTAGRAM */}

        <a
          href="https://www.instagram.com/withh.hk/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="group"
        >
          <div
            className="
              w-9
              h-9
              md:w-10
              md:h-10

              flex
              items-center
              justify-center

              transition-all
              duration-300

              group-hover:-translate-y-1
              group-hover:scale-110
            "
          >
            <img
              src="/icons/Instagram.svg"
              alt="Instagram"
              className="w-full h-full object-contain"
            />
          </div>
        </a>
      </div>

      {/* ================= BOTTOM FOOTER ================= */}

      <div className="mt-auto pt-20">
        <div className="w-full h-px bg-neutral-300" />

        <div
          className="
            flex
            flex-col
            md:flex-row

            items-center
            justify-between

            gap-4

            pt-7
          "
        >
          {/* LEFT */}

          <p className="text-sm md:text-base text-neutral-800">
            Created with love - HK
          </p>

          {/* RIGHT */}

          <p
            className="
              text-sm
              md:text-base
              tracking-wide
              text-neutral-800
            "
          >
            CREATIVE HUMAN
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
