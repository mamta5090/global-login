import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const SparkPage = () => {
  // Multiple refs for all SPARK images
  const sparkRefs = useRef([]);

  useEffect(() => {
    // Animate each spark forward and backward
    sparkRefs.current.forEach((ref) => {
      if (ref) {
        gsap.to(ref, {
          x: 50,             // move 50px on X-axis
          duration: 2,
          repeat: -1,        // infinite loop
          yoyo: true,        // move back and forth
          ease: 'power1.inOut',
        });
      }
    });
  }, []);

  // Positions of each SPARK image (adjust as needed)
  const sparkPositions = [
    { top: '13rem', left: '11rem' },
    { top: '16rem', left: '14rem' },
    { top: '19rem', left: '17rem' },
    { top: '22rem', left: '20rem' },
  ];

  return (
    <div className="relative min-h-screen bg-black">
      <h1 className="text-white text-4xl font-bold text-center pt-10">SPARK Animation</h1>

      {/* Render SPARK images with GSAP animation */}
      {sparkPositions.map((pos, index) => (
        <img
          key={index}
          ref={(el) => (sparkRefs.current[index] = el)}
          src="/Section 2/SPARK-1.png"
          alt={`Spark ${index + 1}`}
          className="absolute"
          style={{
            top: pos.top,
            left: pos.left,
            width: '80px',
            height: '80px',
          }}
        />
      ))}
    </div>
  );
};

export default SparkPage;
