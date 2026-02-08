import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const slides = [
  {
    number: "1500+",
    label: "APIs Protected",
    extraNumber: [
      "98%",
      "400+",
      "98% ",
    ],
     extra: [
      " Secure Access Success Rate",
      " APIs Secured in the Last 30 Days",
      " Link Reliability",
    ],
  },
  {
    number: "250+",
    label: "Active Users",
    extraNumber: [
      "200+",
      "86+",
      "65% ",
    ],
    extra:[
      " APIs Protected",
      " New Organizations Onboarded",
      " Users Manage Multiple API Links",
    ]
  },
];

const Trusted = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  // 🔁 Animate when hoveredIndex changes
  useEffect(() => {
    if (hoveredIndex === 0) {
      gsap.to(leftRef.current, { opacity: 1, x: 0, duration: 0.5 });
      gsap.to(rightRef.current, { opacity: 0.2, x: 100, duration: 0.5 });
    } else if (hoveredIndex === 1) {
      gsap.to(rightRef.current, { opacity: 1, x: 0, duration: 0.5 });
      gsap.to(leftRef.current, { opacity: 0.2, x: -100, duration: 0.5 });
    } else {
      // null: show both cards with full opacity
      gsap.to(leftRef.current, { opacity: 1, x: 0, duration: 0.5 });
      gsap.to(rightRef.current, { opacity: 1, x: 0, duration: 0.5 });
    }
  }, [hoveredIndex]);

  // ⌨️ Handle key press (optional, retained for accessibility)
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "ArrowRight") setHoveredIndex(1);
      else if (e.key === "ArrowLeft") setHoveredIndex(0);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 py-16">
      {/* Background Video */}
      <div className="fixed inset-0 -z-10">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover opacity-5"
        >
          <source src="/videos/a.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Heading */}
      <div className="text-center text-white z-10 mb-12">
        <h2 className="text-8xl sm:text-6xl  bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mb-4">
          Trusted & Secure
        </h2>
        <h3 className="text-4xl sm:text-5xl  bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          At Scale
        </h3>
      </div>

      {/* Cards */}
      <div className="flex flex-col md:flex-row gap-10 justify-center items-center z-10">
        {/* Left Card */}
        <div
          ref={leftRef}
          className="flex flex-col items-center opacity-0 translate-x-[-100px]"
          onMouseEnter={() => setHoveredIndex(0)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {slides[0].extra.length > 0 && hoveredIndex === 0 && (
            <div className="mb-6 text-sm sm:text-base text-left text-gray-400  space-y-2">
              {slides[0].extra.map((point, idx) => (
                <div key={idx} className="flex items-center">
                  <p className="font-bold text-lg bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mr-2">
                    {slides[0].extraNumber[idx]}
                  </p>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          )}
          <div className="border border-blue-600 rounded-xl  px-10 py-6 bg-[#0e0e0e]/80 shadow-lg backdrop-blur-md w-96">
            <p className="text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent text-center">
              {slides[0].number}
            </p>
          </div>
          <p className="mt-2 text-lg text-center text-gray-300">
            {slides[0].label}
          </p>
        </div>

        {/* Right Card */}
        <div
          ref={rightRef}
          className="flex flex-col items-center opacity-0 translate-x-[100px]"
          onMouseEnter={() => setHoveredIndex(1)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {slides[1].extra.length > 0 && hoveredIndex === 1 && (
            <div className="mb-6 text-sm sm:text-base text-left text-gray-400 space-y-2">
              {slides[1].extra.map((point, idx) => (
                <div key={idx} className="flex items-center">
                  <p className="font-bold text-lg bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent mr-2">
                    {slides[1].extraNumber[idx]}
                  </p>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          )}
          <div className="border border-blue-600 rounded-xl px-10 py-6 bg-[#0e0e0e]/80 shadow-lg backdrop-blur-md w-96">
            <p className="text-5xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent text-center">
              {slides[1].number}
            </p>
          </div>
          <p className="mt-2 text-lg text-center text-gray-300">
            {slides[1].label}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Trusted;