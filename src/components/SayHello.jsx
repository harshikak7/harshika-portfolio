import React, { forwardRef, useState } from "react";
import { X } from "lucide-react";

const SayHello = forwardRef(({ children, className = "" }, ref) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !message.trim()) return;

    const subject = encodeURIComponent(
      `Hello from ${name} — Harshika's Portfolio`
    );

    const body = encodeURIComponent(
      `Hi Harshika,\n\n${message}\n\n— ${name}`
    );

    window.location.href =
      `mailto:kolekarharshika7@gmail.com?subject=${subject}&body=${body}`;

    setOpen(false);
    setName("");
    setMessage("");
  };

  return (
    <>
      {/* SAY HELLO BUTTON */}
      <button
        ref={ref}
        type="button"
        onClick={() => setOpen(true)}
        className={`
          ${className}
          relative
          z-10
          cursor-pointer
        `}
      >
        {children}
      </button>

      {/* POPUP */}
      {open && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center px-5">

          {/* BACKDROP */}
          <div
            className="
              absolute inset-0
              bg-black/10
              backdrop-blur-[3px]
              animate-[fadeIn_.3s_ease-out]
            "
            onClick={() => setOpen(false)}
          />

          {/* CARD */}
          <div
            className="
              relative
              z-10

              w-full
              max-w-[500px]

              bg-[#fffdf7]
              rounded-[20px]

              px-7
              py-8
              md:px-10
              md:py-9

              text-[#111]

              shadow-[0_25px_80px_rgba(0,0,0,0.15)]

              animate-[popupIn_.45s_cubic-bezier(.22,1,.36,1)]
            "
          >

            {/* PIN */}
            <div
              className="
                absolute
                left-1/2
                -translate-x-1/2
                -top-4

                w-7
                h-7

                rounded-full
                bg-[#D77C7C]

                shadow-[0_3px_8px_rgba(0,0,0,.15)]
              "
            />

            {/* CLOSE */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="
                absolute
                top-4
                right-4

                w-8
                h-8

                flex
                items-center
                justify-center

                rounded-full

                text-white

               hover:bg-blue-700

                transition-colors
              "
            >
              <X size={17} />
            </button>

            {/* CONTENT */}
            <form onSubmit={handleSubmit}>

              <p
                className="
                  text-[11px]
                  uppercase
                  tracking-[0.16em]
                  text-neutral-400
                  mb-3
                "
              >
                a tiny hello →
              </p>

              <h3
                className="
                  font-serif
                  italic

                  text-[32px]
                  md:text-[40px]

                  leading-none

                  text-[#111]

                  mb-7
                "
              >
                Let's make something{" "}
                <span className="text-[var(--blue)]">
                  interesting.
                </span>
              </h3>

              {/* NAME */}
              <div
                className="
                  text-base
                  md:text-lg
                  leading-[1.7]
                  text-[#111]
                "
              >
                <span>I'm </span>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="your name"
                  className="
                    inline-block

                    w-[125px]
                    md:w-[160px]

                    bg-transparent

                    border-b
                    border-neutral-400

                    outline-none

                    px-1
                    pb-0.5

                    text-[#111]

                    placeholder:text-neutral-400

                    focus:border-black

                    transition-colors
                  "
                />

                <span>
                  {" "}
                  and I'd love to talk about...
                </span>
              </div>

              {/* MESSAGE */}
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="your idea, project, question..."
                rows={3}
                className="
                  mt-6

                  w-full
                  resize-none

                  bg-transparent

                  border-b
                  border-neutral-300

                  outline-none

                  text-base
                  md:text-lg

                  text-[#111]

                  leading-relaxed

                  placeholder:text-neutral-400

                  focus:border-black

                  transition-colors
                "
              />

              {/* SEND */}
              <div className="flex justify-end mt-7">

                <button
                  type="submit"
                  className="
                    group

                    flex
                    items-center
                    gap-2

                    rounded-full

                    bg-[var(--blue)]

                    px-6
                    py-3

                    text-sm
                    text-white

                    transition-all
                    duration-300

                    hover:scale-[1.04]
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
            </form>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }

            to {
              opacity: 1;
            }
          }

          @keyframes popupIn {
            0% {
              opacity: 0;
              transform: translateY(20px) scale(.94) rotate(-1deg);
            }

            100% {
              opacity: 1;
              transform: translateY(0) scale(1) rotate(-1deg);
            }
          }
        `}
      </style>
    </>
  );
});

SayHello.displayName = "SayHello";

export default SayHello;