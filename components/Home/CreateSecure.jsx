"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const CreateSecure = () => {
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0.33, 0.66], ["0%", "-100%"]);

  return (
    <div ref={containerRef} className="relative h-[200vh]">
      {/* 🔹 Fixed Background */}
      <div className="fixed inset-0 -z-10">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/a.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/80" />
      </div>

      {/* 🔸 Sticky Horizontal Scroll Section */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div
          style={{ x }}
          className="flex h-screen w-[200vw] will-change-transform"
        >
          {/* Section 1 */}
          <div className="w-screen flex-shrink-0 flex flex-col justify-center items-center text-center px-4 text-white">
            <div className="max-w-2xl">
              <p
                className="text-7xl font-bold bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(45deg, #3B82F6, #D946EF, #3B82F6)",
                }}
              >
                Create & Secure
              </p>
              <p className="text-sm mt-4">
                This platform lets you create secure API proxy URLs that forward
                traffic to your original APIs, but only if the request comes
                from an approved IP address or domain. No backend changes. No
                authentication overhead. Just simple, fast, and flexible control
                from your browser.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="w-screen flex-shrink-0 flex flex-col justify-center items-center text-center px-4 text-white">
            <div className="max-w-2xl">
              <p
                className="text-7xl font-bold bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(45deg, #3B82F6, #D946EF, #3B82F6)",
                }}
              >
                It’s Free!
              </p>
              <p className="text-sm mt-4">
                Start using the platform completely free — no credit card, no
                account, and no hidden costs. Whether you're building, testing,
                or experimenting, you can create secure API proxy URLs
                instantly, straight from your browser. Only upgrade if you need
                advanced controls — otherwise, everything you need is already
                here.
              </p>
            </div>
          </div>
          {/* Section 2 */}
          <div className="w-screen flex-shrink-0 flex flex-col justify-center items-center text-center px-4 text-white">
            <div className="max-w-2xl">
              <p
                className="text-7xl font-bold bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(45deg, #3B82F6, #D946EF, #3B82F6)",
                }}
              >
                What Is This
              </p>
              <p className="text-7xl font-bold bg-gradient-to-b from-blue-500 to-purple-300 bg-clip-text text-transparent">
                Platform?
              </p>
              <p className="text-sm mt-4">
                This platform lets you create secure API proxy URLs that forward
                traffic to your original APIs, but only if the request comes
                from an approved IP address or domain.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 🔻 Scroll Progress Bar */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 5,
          background: "#3B82F6",
          transformOrigin: "0%",
          scaleX: scrollYProgress,
        }}
      />
    </div>
  );
};

export default CreateSecure;
