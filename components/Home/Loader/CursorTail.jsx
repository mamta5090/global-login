// components/CursorTail.jsx
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CursorTail = ({ length = 20 }) => {
  const segments = useRef([]);
  const coords = Array.from({ length }, () => ({ x: 0, y: 0 }));
  const idle = useRef(false);
  const loopId = useRef(null);
  const [cursorInside, setCursorInside] = useState(true);

  useEffect(() => {
    const move = (e) => {
      setCursorInside(true);
      idle.current = false;

      coords[0] = { x: e.clientX, y: e.clientY };

      for (let i = 1; i < coords.length; i++) {
        coords[i].x += (coords[i - 1].x - coords[i].x) * 0.25;
        coords[i].y += (coords[i - 1].y - coords[i].y) * 0.25;
      }

      coords.forEach((coord, i) => {
        gsap.to(segments.current[i], {
          x: coord.x,
          y: coord.y,
          duration: 0.2,
          ease: 'power2.out',
        });
      });

      clearTimeout(loopId.current);
      loopId.current = setTimeout(() => {
        idle.current = true;
        setCursorInside(false);
        animateInfinity();
      }, 1000);
    };

    const animateInfinity = () => {
      let t = 0;
      const update = () => {
        if (!idle.current) return;
        t += 0.05;

        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const size = 250;

        coords[0].x = centerX + size * Math.sin(t);
        coords[0].y = centerY + size * Math.sin(t) * Math.cos(t);

        for (let i = 1; i < coords.length; i++) {
          coords[i].x += (coords[i - 1].x - coords[i].x) * 0.25;
          coords[i].y += (coords[i - 1].y - coords[i].y) * 0.25;
        }

        coords.forEach((coord, i) => {
          gsap.to(segments.current[i], {
            x: coord.x,
            y: coord.y,
            duration: 0.2,
            ease: 'power2.out',
          });
        });

        requestAnimationFrame(update);
      };

      update();
    };

    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [length]);

  return (
    <>
      {coords.map((_, i) => (
        <div
          key={i}
          ref={(el) => (segments.current[i] = el)}
          className="fixed top-0 left-0 w-2 h-2 bg-cyan-300 rounded-full pointer-events-none z-[9999]"
          style={{
            boxShadow: '0 0 10px #00fff7, 0 0 20px #00fff7',
            opacity: (1 - i / length).toFixed(2),
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </>
  );
};

export default CursorTail;
