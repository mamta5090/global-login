import React from 'react';

const Sharing = () => {
  return (
   <div className=" flex-1 bg-black border rounded-2xl border-white p-3 "
            style={{
          backgroundImage: "url('/Section 1/A2.png'), url('/Section 1/A2.png')",
          backgroundPosition: "10% 15%, 90% 65%",
          backgroundSize: "90px 90px, 90px 90px",
          backgroundRepeat: "no-repeat",
        }}>
            
<div className='h-100 relative '  style={{
            backgroundImage: "url('/Section 1/BG.png')",
            backbackgroundSize: 'contain',
             backgroundSize: "400px 200px",
             backgroundPosition: "0%",
            backgroundRepeat: "no-repeat",
          }}>

               <img src="/Section 4/B1.png" className="absolute top-35 lg:ml-8 sm:ml-2 w-20 "  
  style={{
    zIndex: 100,
    backdropFilter: "blur(4px)",
  }}/>
        <img src="/Section 4/B2.png" className="absolute top-35 lg:ml-40 sm:ml-60 w-20" 
  style={{
    zIndex: 100,
    backdropFilter: "blur(4px)",
  }}/>
          <img src="/Section 4/B3.png" className="absolute top-35 lg:ml-70 sm:ml-120 w-20" 
           style={{
    zIndex: 100,
    backdropFilter: "blur(4px)",
  }}/>
             <img src="/Section 4/L1.png" className="absolute top-42 ml-25 w-20"/>
        <img src="/Section 4/L2.png" className=' absolute top-48 ml-25 w-20'/>
         <img src="/Section 4/L3.png" className=' absolute top-54 ml-25 w-20'/>
          <img src="/Section 4/L4.png" className=' absolute top-48 ml-57 w-20'/>

           <img src="/Section 4/SPARK-1.png" className=' absolute top-37 lg:ml-30  w-10'/>
             <img src="/Section 4/SPARK-2.png" className=' absolute top-44 lg:ml-60  w-10'/>
             <img src="/Section 4/SPARK-3.png" className=' absolute top-50 lg:ml-30  w-10' />
             <img src="/Section 4/SPARK.png" className=' absolute top-44 lg:ml-30  w-10'/>
          </div>

              <div className="   max-w-xs md:max-w-md text-center md:text-left">
        <p className="text-xl md:text-2xl font-semibold mb-2 text-white">
         Partner API Sharing
        </p>
        <p className="text-gray-400 text-sm md:text-base">
        Give selected partnres access via unique proxy links, without opening up the whole API.
        </p>
      </div>
            </div>
  );
};

export default Sharing;

