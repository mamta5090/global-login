"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import Header from './Header'
import { motion } from "framer-motion";

export default function HomePage() {
  const videoRef1 = useRef(null);
  const textRef1 = useRef(null);
  const text = "API SECURITY MADE EFFORTLESS";
  const words = text.split(" ");

  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const video = videoRef1.current;
    const text = textRef1.current;

    if (!video || !text) return;

    const handleCanPlay = () => {
      if (!videoRef1.current || !textRef1.current) return;

      const tl = gsap.timeline();
      tl.fromTo(
        videoRef1.current,
        { opacity: 0 },
        { opacity: 1, duration: 2, ease: "power2.out" }
      ).fromTo(
        textRef1.current,
        { y: 95, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power5.out" },
        "-=1.5"
      );
    };

    video.addEventListener("canplaythrough", handleCanPlay);
    return () => video.removeEventListener("canplaythrough", handleCanPlay);
  }, []);

  return (
    <div className="w-full">
      <Header />

      <section className="relative w-full h-screen overflow-hidden">
        {/* Background video */}
        <video
          // ref={videoRef1}
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/videos/b.mp4" type="video/mp4" />
        </video>

        {/* Overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/30 to-black z-10"></div>

        <div className="relative z-40 flex flex-col items-center justify-end h-full text-center px-4 pb-24">
          <div className="p-4 rounded">
            {/* <p
              ref={textRef1}
              className="text-white text-3xl md:text-5xl lg:text-7xl font-extrabold mb-4"
              style={{
                textShadow: isHovered ? "3px 10px 30px blue" : "none",
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              API SECURITY MADE EFFORTLESS
            </p> */}
            {/* <motion.p
              className="text-3xl md:text-5xl lg:text-7xl font-extrabold mb-4 bg-gradient-to-r from-cyan-400 via-teal-300 to-green-300 bg-clip-text text-transparent"
              animate={{
                textShadow: isHovered
                  ? "0px 0px 30px rgba(184, 255, 229, 0.8)"
                  : "0px 0px 0px rgba(0,0,0,0)",
              }}
              transition={{ duration: 1 }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              API SECURITY MADE EFFORTLESS
            </motion.p> */}
            {/* <motion.p
              className={`text-3xl md:text-5xl lg:text-7xl font-extrabold mb-4 
              text-center transition-all duration-700 ease-in-out 
              bg-clip-text text-transparent
              ${
                isHovered
                  ? "bg-gradient-to-r from-cyan-400 via-teal-300 to-green-300"
                  : "text-gray-300"
              }`}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              API SECURITY MADE EFFORTLESS
            </motion.p> */}
            <div className="text-3xl md:text-5xl lg:text-7xl font-extrabold text-center flex flex-wrap justify-center gap-3">
              {words.map((word, index) => (
                <span
                  key={index}
                  className="text-transparent bg-clip-text bg-[linear-gradient(to_right,#ffffff,#ffffff)] transition-all duration-500 ease-in-out hover:bg-[linear-gradient(to_right,#22d3ee,#2dd4bf,#86efac)] hover:drop-shadow-[0_0_10px_rgba(184,255,229,0.7)]"
                >
                  {word}
                </span>
              ))}
            </div>

            <p className="text-white mx-auto text-center md:text-lg max-w-2xl">
              Secure and share your APIs without writing a single line of code
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
