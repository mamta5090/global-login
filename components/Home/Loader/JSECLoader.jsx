import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";
import CursorTail from "./CursorTail";
import gsap from "gsap";

// --- Main Loader ---
const JSECLoader = ({ onFinish }) => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const raysRef = useRef(null);
  const [loading, setLoading] = useState(true);
  // const loading = true;
  const handleMouseLeave = () => {
    gsap.to(textRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "power2.out",
    });
  };

  // Tilt text based on mouse movement
  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    gsap.to(textRef.current, {
      rotateY: x * 60,
      rotateX: -y * 60,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  useEffect(() => {
    // Animate rotating rays
    gsap.to(raysRef.current, {
      rotate: 360,
      repeat: -1,
      duration: 8,
      ease: "none",
    });

    // Glow pulse on text
    gsap.to(textRef.current, {
      textShadow: "0 0 30px #00fff7, 0 0 60px #00fff7",
      repeat: -1,
      yoyo: true,
      duration: 2,
      ease: "sine.inOut",
    });

    // Exit loader after 10 seconds
    const timeout = setTimeout(() => {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 1,
        onComplete: () => {
          setLoading(false);
          if (onFinish) onFinish();
        },
      });
    }, 10000);
    return () => clearTimeout(timeout);
  }, [onFinish]);

  if (!loading) return null;

  return (
    <motion.div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1000 }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <CursorTail /> {/* Snake-like cursor tail */}
      {/* Rotating light rays */}
      <div
        ref={raysRef}
        className="absolute w-[300px] h-[300px] border-4 border-cyan-400 rounded-full opacity-20"
        style={{
          boxShadow: "0 0 60px 20px #00fff755",
        }}
      />
      {/* Glowing JSEC text */}
      <div className="flex flex-col items-center z-10 relative">
        <motion.h1
          ref={textRef}
          className="text-7xl md:text-9xl font-bold text-cyan-300"
          style={{
            fontFamily: '"Orbitron", sans-serif',
            textShadow: "0 0 20px #00fff7, 0 0 40px #00fff7",
            transition: "transform 0.3s ease",
          }}
        >
          JSEC
        </motion.h1>

        <motion.p
          className="text-cyan-200 text-xl md:text-2xl mt-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          style={{
            fontFamily: '"Orbitron", sans-serif',
            textShadow: "0 0 10px #00fff7",
          }}
        >
          A step towards security
        </motion.p>
      </div>
      {/* Particle ambient dust */}
      <div
        ref={raysRef}
        className="absolute inset-0 overflow-hidden z-0 pointer-events-none"
        style={{
          transformOrigin: "50% 50%",
        }}
      >
        {[...Array(20)].map((_, i) => (
          <span
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full opacity-30 animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${2 + Math.random() * 3}s`,
              animationDelay: `${Math.random()}s`,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default JSECLoader;
