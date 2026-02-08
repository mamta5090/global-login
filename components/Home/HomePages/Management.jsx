


import React from 'react';

const Management = () => {
  return (
  <div className="flex-1 bg-black border rounded-2xl border-white min-w-110" 
            style={{backgroundImage:"url('/Section 3/A1.png')",            
                         backgroundSize:"90px 90px",
             backgroundRepeat: "no-repeat",
              backgroundPosition: "90% 30%",
            }}>
              …Monitoring & Management content…

  <div className="px-10  bg-black">
        <p className="text-white text-2xl md:text-3xl lg:text-2xl ">
          Monitoring & Management
        </p>
        <span className="text-white text-sm md:text-base max-w-xl">
          Track uses , view logs, edit and revoke API proxy linkd as needed, all from youe dashboard.
        </span>
      </div>

       <div
          className="relative  mt-5 w-full max-w-[420px] h-[300px]  border  rounded-2xl bg-cover "
          style={{
            backgroundImage: "url('/Section 1/bg.png')",
            backbackgroundSize: 'contain'
          }}
        >
        <img src="/Section 3/B2.png" className="absolute top-10 left-3 w-25"/>
        <img src="/Section 3/B2.png" className="absolute top-17 left-3 w-25"/>
          <img src="/Section 3/B2.png" className="absolute top-24 left-3 w-25 "/>
        <img src="/Section 3/B4.png" className="absolute top-31 left-3 w-25"  style={{
    zIndex: 100,
    backdropFilter: "blur(4px)",
  }}/>
        <img src="/Section 3/Line.png" className=' absolute top-30 left-25 w-47' />

         <img src="/Section 3/E1.png" className=' absolute top-28 left-58 w-45'  style={{
    zIndex: 100,
    backdropFilter: "blur(4px)",
  }}/>
          <img src="/Section 3/E2.png" className=' absolute top-60 left-58 w-45'  style={{
    zIndex: 100,
    backdropFilter: "blur(4px)",
  }}/>
           <img src="/Section 3/D1.png" className=' absolute top-38 left-80 w-20'/>
             <img src="/Section 3/D2.png" className=' absolute top-38 left-58 w-20'/>
                          <img src="/Section 3/SPARK.png" className=' absolute top-26 left-49 w-10'/>
                          <img src="/Section 3/SPARK.png" className=' absolute top-57 left-49 w-10'/>
        </div>

            </div>
  );
};

export default Management;

