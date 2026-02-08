"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";


const Pages = () => {
  const a1Ref = useRef(null);
  const a2Ref = useRef(null);
  const a3Ref = useRef(null);
  const a4Ref = useRef(null);
  const B1Ref = useRef(null);
  const B2Ref = useRef(null);
  const a1BgRef = useRef(null);
  const a5Ref = useRef(null);
  const a6Ref = useRef(null);
  const a7Ref = useRef(null);
  const a8Ref = useRef(null);
  // At the top of your component
const sparkRefs = useRef([]);
sparkRefs.current = [];



useEffect(() => {
  sparkRefs.current.forEach((ref) => {
    gsap.to(ref, {
      x: 50,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  });

  const rotateBackAndForth = (ref) => {
    if (!ref?.current) return;

    const tl = gsap.timeline({ repeat: -1 });
    tl.to(ref.current, { rotation: 180, duration: 2, ease: "linear" })
      .to(ref.current, { rotation: -180, duration: 2, ease: "linear" })
      .to({}, { duration: 5 });
  };

  [a1Ref, a2Ref, a3Ref, a4Ref, a5Ref, a6Ref, a7Ref, a8Ref].forEach(rotateBackAndForth);
}, []);




  return (
    <div className="bg-black p-2 min-h-screen">
      {/* Responsive flex wrapper */}
      <div className="flex flex-col lg:flex-row lg:space-y-0 lg:space-x-4 w-full h-full">
        {/* Left two rows of cards */}
        <div className="flex flex-col space-y-3 flex-1 min-w-2/3">
          {/* Row 1: Internal API Access */}
          <div className="flex flex-col md:flex-row md:space-x-3 space-y-3 md:space-y-0 lg:max-h-1/2">
            <div className="relative flex flex-col md:flex-row bg-black border rounded-2xl border-white p-4 max-w-5xl mx-auto max-h-[400px]">
              {/* Rotating Images */}
              <img
                ref={a1Ref}
                src="/Section 1/A1.png"
                className="absolute top-10 left-1/3 w-[90px] h-[90px]"
                alt="A1"
              />
              <img
                ref={a2Ref}
                src="/Section 1/A2.png"
                className="absolute top-[70%] left-5 w-[90px] h-[90px]"
                alt="A2"
              />

              {/* Left section - Background and Icons */}
              <div
                className="relative flex-1 min-h-[300px] sm:min-h-[400px]"
                style={{
                  backgroundImage: "url('/Section 1/bg.png')",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "0% 10%",
                  backgroundSize: "contain",
                }}
              >
                <img src="/Section 1/Glow.png" alt="Glow" className="absolute top-20 left-10 w-24 md:w-28" />
                <img src="/Section 1/Lock.png" className="absolute top-24 left-16 w-16" style={{ zIndex: 5, backdropFilter: "blur(2px)" }} />
                <img ref={B1Ref} src="/Section 1/B1.png" className="absolute top-36 left-10 w-10" />
                <img  src="/Section 1/B1.png" className="absolute top-38 left-10 w-10" />
                <img src="/Section 1/B1.png" className="absolute top-40 left-10 w-10" />
                <img src="/Section 1/Line.png" className="absolute top-36 left-28 w-16" />
                <img  src="/Section 1/SPARK.png" className="absolute top-33 left-41 w-6" />
              </div>

              {/* Right section - Text */}
              <div className="flex-1 flex items-center justify-center p-4">
                <div className="max-w-xs md:max-w-md text-center md:text-left">
                  <p className="text-xl md:text-2xl font-semibold mb-2 text-white">
                    Internal API Access
                  </p>
                  <p className="text-white text-sm md:text-base">
                    Limit access to sensitive APIs for internal teams, office networks, or cloud environments.
                  </p>
                </div>
              </div>
            </div>
          
 {/* …Microservices Gateway content… */}
          <div
  className="relative flex-1 bg-black p-1 m border rounded-2xl border-white max-h-[400px]"

>
   <img
   ref={a3Ref}
    src="/Section 3/A1.png"
    alt="A1"
    className="absolute"
    style={{ top: "25%", right: "10%", width: "90px", height: "90px" }}
  />
  <div className="bg-black">
    <p className="text-white text-2xl md:text-3xl lg:text-4xl mb-2">
      Microservices Gateway
    </p>
    <span className="text-white text-sm md:text-base max-w-xl inline-block">
      Control access between services in your architecture using lightweight, IP/domain rules.
    </span>
  </div>

  <div
    className="relative h-100 max-w-[400px] mr-0"
    style={{
      backgroundImage: "url('/Section 1/bg.png')",
      backgroundSize: "400px 250px",
      backgroundRepeat: "no-repeat",
      backgroundPosition: "10% 10%",
    }}
  >
    <img
      src="/Section 2/D1.png"
      className="absolute top-10 left-8 w-35"
      style={{ zIndex: 100, backdropFilter: 'blur(4px)' }}
    />
    <img
      src="/Section 2/D2.png"
      className="absolute top-29 left-8 w-35"
      style={{ zIndex: 100, backdropFilter: 'blur(4px)' }}
    />
    <img
      src="/Section 2/D3.png"
      className="absolute top-48 left-8 w-35"
      style={{ zIndex: 100, backdropFilter: 'blur(4px)' }}
    />
    <img src="/Section 2/Line.png" className="absolute top-20 left-20 w-80" />
   <img
  ref={(el) => el && sparkRefs.current.push(el)}
  src="/Section 2/SPARK-1.png"
  className="absolute top-13 left-47"
/>
<img
  ref={(el) => el && sparkRefs.current.push(el)}
  src="/Section 2/SPARK-1.png"
  className="absolute top-32 left-47"
/>
<img
  ref={(el) => el && sparkRefs.current.push(el)}
  src="/Section 2/SPARK-1.png"
  className="absolute"
  style={{ top: '13rem', left: '11.75rem' }}
/>



  </div>
</div>

          </div>

          {/* Row 2: Monitoring & Management + Partner API Sharing */}

          {/*Monitoring & Management */}
          <div className=" relative flex flex-col md:flex-row md:space-x-3 9 max-h-1/2">


        <div className="relative flex-1 border rounded-2xl border-white p-4 lg:max-w-[50%] lg:max-h-[60vh] bg-black">
  {/* A1 image that can be animated */}
  <img
    ref={a4Ref}
    src="/Section 3/A1.png"
    alt="A1"
    className="absolute w-[90px] h-[90px] right-[10%] top-[30%]"
  />
  {/* Text Section */}
  <div className="px-4 md:px-10 bg-black rounded-xl py-2 ">
    <p className="text-white text-base md:text-xl font-semibold">
      Monitoring & Management
    </p>
    <span className="text-white text-sm md:text-base block mt-1">
      Track usage, view logs, edit and revoke API proxy links as needed, all from your dashboard.
    </span>
  </div>

  {/* Image Card Section */}
  <div
    className="relative  w-full max-w-[440px]  h-[200px] border rounded-2xl bg-cover bg-center mx-auto"
    style={{
      backgroundImage: "url('/Section 1/bg.png')",
      backgroundSize: 'contain',
      backgroundRepeat:"no-repeat",
       backgroundSize: "440px 200px",
      backgroundPosition: "10% 10",
    }}
  >
    {/* Left Vertical Stack */}
    <img src="/Section 3/B2.png" className="absolute top-6 left-3 w-16 sm:w-20" />
    <img src="/Section 3/B2.png" className="absolute top-11 left-3 w-16 sm:w-20" />
    <img src="/Section 3/B2.png" className="absolute top-16 left-3 w-16 sm:w-20" />
    <img
      src="/Section 3/B4.png"
      className="absolute top-22 left-3 w-16 sm:w-20 z-20"
      style={{ backdropFilter: 'blur(4px)' }}
    />

    {/* Vertical Line and Right Side Images */}
    <img src="/Section 3/Line.png" className="absolute top-12 left-20 w-40 sm:w-52" />

    <img
      src="/Section 3/E1.png"
      className="absolute top-10 left-58 w-48 z-20"
      style={{ backdropFilter: 'blur(4px)' }}
    />
    <img
      src="/Section 3/E2.png"
      className="absolute top-42 left-58 w-48 z-20"
      style={{ backdropFilter: 'blur(4px)' }}
    />

    <img src="/Section 3/D1.png" className="absolute top-20 left-83 w-20" />
    <img src="/Section 3/D2.png" className="absolute top-20 left-60 w-20" />

    {/* Spark icons */}
    <img ref={(el) => el && sparkRefs.current.push(el)}
     src="/Section 3/SPARK.png" className="absolute top-8 left-42 w-6 sm:w-10" />
    <img ref={(el) => el && sparkRefs.current.push(el)}
     src="/Section 3/SPARK.png" className="absolute top-42 left-42 w-6 sm:w-10" />
  </div>
</div>


{/*Partner API Sharing */}

         <div className="relative flex-1 bg-black border rounded-2xl border-white p-3 lg:max-h-82">
  {/* A5 image */}
  <img
    ref={a5Ref}
    src="/Section 1/A2.png"
    className="absolute"
    style={{
      top: '15%',
      left: '10%',
      width: '90px',
      height: '90px',
    }}
  />

  {/* A6 image */}
  <img
    ref={a6Ref}
    src="/Section 1/A2.png"
    className="absolute"
    style={{
      top: '65%',
      right: '10%',
      width: '90px',
      height: '90px',
    }}
  />
  <div
    className="h-100 relative"
    style={{
      backgroundImage: "url('/Section 1/BG.png')",
      backgroundSize: "400px 200px",
      backgroundPosition: "10% 7%",
      backgroundRepeat: "no-repeat",
    }}
  >
    {/* All your images */}
    <img ref={(el) => el && sparkRefs.current.push(el)}
    src="/Section 4/B1.png" className="absolute top-15 lg:ml-5 sm:ml-2 w-20" style={{ zIndex: 100, backdropFilter: "blur(4px)" }} />
    <img src="/Section 4/B2.png" className="absolute top-15 lg:ml-40 sm:ml-60 w-20" style={{ zIndex: 100, backdropFilter: "blur(4px)" }} />
    <img src="/Section 4/B3.png" className="absolute top-15 lg:ml-70 sm:ml-120 w-20" style={{ zIndex: 100, backdropFilter: "blur(4px)" }} />
    <img src="/Section 4/L1.png" className="absolute top-22 ml-25 w-20" />
    <img src="/Section 4/L2.png" className="absolute top-35 ml-25 w-20" />
    <img src="/Section 4/L3.png" className="absolute top-28 ml-25 w-20" />
    <img src="/Section 4/L4.png" className="absolute top-28 ml-57 w-20" />
    <img ref={(el) => el && sparkRefs.current.push(el)}
     src="/Section 4/SPARK-1.png" className="absolute top-17 lg:ml-23 w-10" />
    <img ref={(el) => el && sparkRefs.current.push(el)}
    src="/Section 4/SPARK-2.png" className="absolute top-23 lg:ml-23 w-10" />
    <img ref={(el) => el && sparkRefs.current.push(el)}
     src="/Section 4/SPARK-3.png" className="absolute top-30 lg:ml-23 w-10" />
    <img ref={(el) => el && sparkRefs.current.push(el)}
     src="/Section 4/SPARK.png" className="absolute top-23 lg:ml-55 w-10" />

    {/* TEXT INSIDE RELATIVE CONTAINER */}
    <div className="pt-54 px-4"> {/* Adjust pt (padding-top) so text appears below the images */}
      <p className="text-xl md:text-2xl font-semibold text-white">
        Partner API Sharing
      </p>
      <p className="text-gray-400 text-sm md:text-base">
        Give selected partners access via unique proxy links, without opening up the whole API.
      </p>
    </div>
  </div>
</div>

          </div>
        </div>

        {/* Right tall card: Product Beta/Testing */}

         {/* …Product Beta/Testing content… */}
       <div className="relative flex-1 bg-black border rounded-2xl border-white p-6 h-[45rem]">
  {/* Replacing background A1 with img */}
 <img
  ref={a7Ref}
  src="/Section 1/A1.png"
  className="absolute"
  style={{
    top: "5%",
    right: "10%",
    width: "90px",
    height: "90px",
  }}
/>

<img
  ref={a8Ref}
  src="/Section 1/A2.png"
  className="absolute"
  style={{
    bottom: "10%",
    left: "10%",
    width: "90px",
    height: "90px",
  }}
/>

         <div className='relative h-230  ' style={{
            backgroundImage: "url('/Section 5/BG.png')",
           backgroundSize:"350px 550px",
             backgroundRepeat: "no-repeat",
              backgroundPosition: "50% 5%",
          }}>

<img src="/Section 5/B1.png" className='absolute top-15 ml-40'
 style={{zIndex:10,
   backdropFilter: "blur(4px)",
 }}/>
<img src="/Section 5/C1.png" className='absolute top-40 ml-30'
 style={{zIndex:10,
  
 }}/>
            
            <div className='flex flex-row '>
              <img src="/Section 5/D1.png" className='absolute top-105 ml-25'/>
               <img src="/Section 5/D2.png" className='absolute top-105 ml-35'/>
                <img src="/Section 5/D3.png"  className='absolute top-105 ml-45'
                 style={{
    zIndex: 100,
    backdropFilter: "blur(4px)",
  }}/>
                 <img src="/Section 5/D4.png" className='absolute top-105 ml-80'/>
            </div>
             <div className="absolute top-150 left-0 w-full px-20 ">
        <p className="text-white text-xl">Product Beta/Testing</p>
        <span className="text-white text-balance">
          Protect pre-launched APIs from public exposure while skipping full auth setup
        </span>
      </div>

         </div>
          

        </div>

      </div>
    </div>
  );
};

export default Pages;
