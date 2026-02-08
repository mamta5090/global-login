"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const KeyUse = () => {
     const centerImageRef = useRef(null);
  return (
    <div>
   <section className="relative w-full h-screen overflow-hidden bg-black bg-center">
  <div className="flex flex-row items-center justify-center h-full">
    {/* Left text */}
    <div className="flex flex-col pt-24 text-6xl bg-gradient-to-b from-blue-500 to-purple-300 bg-clip-text text-transparent">
 <p
              className="text-8xl bg-clip-text text-transparent transition-transform scale-x-140 py-6"
              style={{
                backgroundImage:
                  "linear-gradient(45deg, #D946EF, #D946EF, #3B82F6, #D946EF, #3B82F6, #D946EF)",
              }}
            >Key</p>
 <p
              className="text-8xl bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(45deg, #D946EF, #D946EF, #3B82F6, #D946EF, #3B82F6, #D946EF)",
              }}
            >Use</p>
    </div>

    {/* Center image */}
    <img
      ref={centerImageRef}
      src="/icons/MOB1.png"
      alt="Background"
      className="max-h-[80%] w-auto pt-16 transition-transform "
    />

    {/* Right text */}
    <div className="pt-24">
 <p
              className="text-8xl bg-clip-text text-transparent transition-transform scale-130"
              style={{
                backgroundImage:
                  "linear-gradient(45deg, #D946EF, #D946EF, #3B82F6, #D946EF, #3B82F6, #D946EF)",
              }}
            >
        Cases
      </p>
    </div>
  </div>
</section>
   
    </div>
  )
}

export default KeyUse
