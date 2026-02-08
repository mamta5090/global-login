import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CoreFeature = () => {
  const sectionRef = useRef(null);
  const mobileRef = useRef(null);
  const featuresRef = useRef(null);
  const titleRef = useRef(null);
  const backgroundImageRef = useRef(null); 
  const mobileTitleRef = useRef(null);
  const tiltContainerRef = useRef(null);
  const handleMouseMove = (e) => {
    const rect = tiltContainerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const offsetX = e.clientX - centerX;
    const offsetY = e.clientY - centerY;

    const maxRotationX = 10; // up/down
    const maxRotationY = 15; // left/right

    const rotationX = (-offsetY / (rect.height / 2)) * maxRotationX;
    const rotationY = (offsetX / (rect.width / 2)) * maxRotationY;

    gsap.to(mobileRef.current, {
      rotateX: rotationX,
      rotateY: rotationY,
      scale: 1.03,
      transformPerspective: 1000,
      transformOrigin: "center",
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const resetTilt = () => {
    gsap.to(mobileRef.current, {
      rotateX: 0,
      rotateY: 0,
      scale: 1,
      duration: 0.5,
      ease: "power3.out",
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center+=100",
          toggleActions: "play none none reverse",
        },
      });

      tl.from(mobileRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      });
      if (window.innerWidth < 1024) {
        tl.from(mobileTitleRef.current, {           
          opacity: 0,
          y: 40,
          duration: 1,
          ease: "power2.out",
        });
      }

      tl.from(featuresRef.current, {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: "power2.out",
      });

      tl.from(titleRef.current, {
        opacity: 0,
        y: 20,
        duration: 1,
        ease: "power2.out",
      });

      tl.from(
        backgroundImageRef.current,
        {
          scale: 0.8,
          opacity: 0,
          duration: 1,
          ease: "power2.out",
        },
        "<"
      ); 
    }, sectionRef);
    gsap.to(backgroundImageRef.current, {
      rotation: 360,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black text-white min-h-screen w-full flex flex-col items-center justify-center py-32 px-4 overflow-hidden"
      onMouseMove={handleMouseMove} 
      onMouseLeave={resetTilt} 
    >
      {/* Background Image */}
      <div
        ref={backgroundImageRef}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
  h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] md:h-[500px] md:w-[500px] lg:h-[700px] lg:w-[700px]
  bg-cover bg-center z-0"
        style={{ backgroundImage: "url('/icons/bg.png')" }}
      />

      {/* Feature Layout */}
      <h2
        ref={mobileTitleRef}
        className="block lg:hidden text-3xl sm:text-4xl font-bold mb-12 text-transparent bg-clip-text text-center z-10"
        style={{
          backgroundImage: "linear-gradient(90deg, #ec4899, #3b82f6)",
        }}
      >
        Core
        <br />
        Features
      </h2>
      <div
        ref={featuresRef}
        className="relative z-10 flex flex-col lg:flex-row items-center justify-center gap-16 w-full max-w-6xl"
      >
        {/* Left Features */}
        <div className="flex flex-col items-end gap-8 z-20">
          <FeatureItem
            number="1"
            text="Create API Proxy Links Instantly"
            points={[
              "No backend setup required",
              "Works with all REST APIs",
              "Instant URL generation",
            ]}
          />
          <FeatureItem
            number="2"
            text="Restrict Access By IP Or Domain"
            points={[
              "Supports domain whitelisting",
              "IP-based protection",
              "Blocks unauthorized access",
            ]}
          />
        </div>

        {/* Mobile and Background Title */}
        <div className="relative z-10 flex justify-center items-center">
          {/* Title Behind Mobile */}
          <div
            ref={titleRef}
            className="absolute inset-0 lg:flex hidden items-center justify-center -translate-y-76 pointer-events-none z-0"
          >
            <p
              className="text-4xl sm:text-[40px] md:text-[48px] lg:text-[56px]  leading-tight text-transparent bg-clip-text select-none text-center"
              style={{
                backgroundImage: "linear-gradient(90deg, #ec4899, #3b82f6)",
              }}
            >
              Core
              <br />
              Features
            </p>
          </div>

          {/* Mobile Image */}
          <div
            ref={tiltContainerRef}
            style={{ perspective: "1000px" }}
            className="relative z-10 flex justify-center items-center w-full lg:w-[400px]"
          >
            <div ref={mobileRef}>
              <img
                src="/icons/MOB1.png"
                alt="Mobile Preview"
                className="w-auto max-h-[520px] mx-auto"
              />
            </div>
          </div>
        </div>

        {/* Right Features */}
        <div className="flex flex-col items-start gap-8 z-20">
          <FeatureItem
            number="3"
            text="No Need For API Keys Or OAuth"
            points={[
              "Simplified access",
              "Ideal for frontend apps",
              "Quick prototyping",
            ]}
          />
          <FeatureItem
            number="4"
            text="Manage Everything Via A Simple Web Form"
            points={["No coding needed", "User-friendly UI", "Live updates"]}
          />
        </div>
      </div>
    </section>
  );
};

const FeatureItem = ({ number, text, points = [] }) => (
  <div className="relative group cursor-pointer w-full max-w-xs">
    {/* Gradient border wrapper */}
    <div className="absolute inset-0 rounded-2xl p-[1px] bg-gradient-to-r from-pink-500 to-blue-500 z-0 group-hover:shadow-xl transition-shadow duration-300" />

    {/* Inner container */}
    <div className="relative bg-black/40 backdrop-blur-md text-white rounded-2xl px-5 py-4 shadow-md overflow-hidden transition-all duration-300 ease-in-out transform group-hover:scale-[1.03] z-10">
      {/* Header with number and text */}
      <div className="flex justify-between items-center">
        <div className="text-sm font-semibold">{text}</div>
        <div className="w-8 h-8 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center text-sm border border-white/10">
          {number}
        </div>
      </div>

      {/* Points list — hidden by default, expands on hover */}
      {points.length > 0 && (
        <ul className="mt-2 max-h-0 opacity-0 overflow-hidden transition-all duration-500 ease-in-out group-hover:max-h-40 group-hover:opacity-100 space-y-1 text-xs text-white/80">
          {points.map((pt, idx) => (
            <li key={idx}>• {pt}</li>
          ))}
        </ul>
      )}
    </div>
  </div>
);

export default CoreFeature;
