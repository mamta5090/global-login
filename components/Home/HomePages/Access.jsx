import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const Access = () => {
  const a1Ref = useRef(null);
  const a2Ref = useRef(null);

  useEffect(() => {
    gsap.to(a1Ref.current, {
      rotation: 360,
      duration: 10,
      repeat: -1,
      ease: "linear",
    });

    gsap.to(a2Ref.current, {
      rotation: -360,
      duration: 10,
      repeat: -1,
      ease: "linear",
    });
  }, []);

  return (
    <div className="relative flex-2 bg-black border rounded-2xl border-white p-2 min-h-100 min-w-110">
      {/* Replace A1, A2 background with images */}
      <img
        ref={a1Ref}
        src="/Section 1/A1.png"
        className="absolute top-10 left-1/3 w-[90px] h-[90px]"
        alt="A1"
      />
      <img
        ref={a2Ref}
        src="/Section 1/A2.png"
        className="absolute top-3/4 left-0 w-[90px] h-[90px]"
        alt="A2"
      />

      {/* Existing content */}
      <div
        className="h-90 w-90"
        style={{
          backgroundImage: "url('/Section 1/bg.png')",
          backgroundSize: "contain",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "0% 60%",
        }}
      >
        <img
          src="/Section 1/Glow.png"
          alt="Glow"
          className="absolute mt-20 ml-18"
        />
        <img
          src="/Section 1/Lock.png"
          className="absolute mt-24 ml-31"
          style={{ zIndex: 100, backdropFilter: "blur(4px)" }}
        />
        <img src="/Section 1/B1.png" className="absolute mt-40 ml-15" />
        <img src="/Section 1/B1.png" className="absolute mt-45 ml-15" />
        <img src="/Section 1/B1.png" className="absolute mt-50 ml-15" />
        <img src="/Section 1/Line.png" className="absolute mt-35 ml-45" />
        <img src="/Section 1/SPARK.png" className="absolute mt-28 ml-65" />
      </div>

      <div className="mt-6 md:mt-0 md:ml-10 max-w-xs md:max-w-md text-center md:text-left">
        <p className="text-xl md:text-2xl font-semibold mb-2 text-white">
          Internal API Access
        </p>
        <p className="text-white text-sm md:text-base">
          Limit access to sensitive APIs for internal teams, office networks, or
          cloud environments.
        </p>
      </div>
    </div>
  );
};

export default Access;
