// import React from 'react';

// const Gateway = () => {
//   return (
//     <div className="relative w-full h-screen bg-black flex flex-col justify-between overflow-hidden">
    
//       <div className="flex flex-col items-center justify-center text-center px-4 py-8 md:py-12">
//         <p className="text-white text-2xl md:text-3xl lg:text-4xl mb-2">
//           Microservices Gateway
//         </p>
//         <span className="text-white text-sm md:text-base max-w-xl">
//           Control access between services in your architecture using lightweight, IP/domain rules.
//         </span>
//       </div>

    
//       <div className="relative flex-1 flex items-center justify-center">
     
//         <img
//           src="/Section 2/BG.png"
//           alt="Background"
//           className="absolute inset-0 w-full h-full object-contain px-6 pointer-events-none"
//         />

   
//         <div className="relative flex flex-col items-center space-y-4 ">
//           <img src="/Section 2/D1.png" alt="D1" className="w-16 md:w-20 lg:w-24" />
//           <img src="/Section 2/D2.png" alt="D2" className="w-16 md:w-20 lg:w-24" />
//           <img src="/Section 2/D3.png" alt="D3" className="w-16 md:w-20 lg:w-24" />
//         </div>

// <div className="transition transform scale-x-100">
//   <img src="/Section 2/Line.png"/>
// </div>

       
//         <img
//           src="/Section 1/A2.png"
//           alt="A2"
//           className="absolute top-10 md:top-20 left-1/2 transform -translate-x-1/2 w-16 md:w-24 lg:w-32 pointer-events-none"
//         />
//         <img
//           src="/Section 2/A1.png"
//           alt="A1"
//           className="absolute bottom-10 md:bottom-20 left-1/4 w-16 md:w-24 lg:w-32 pointer-events-none"
//         />
//       </div>
//     </div>
//   );
// };

// export default Gateway;


import React from 'react';

const Gateway = () => {
  return (
    <div className=" flex-1 bg-black p-1 min-w-110 border rounded-2xl border-white "  style={{
          backgroundImage: "url('/Section 3/A1.png'), url('/Section 1/A2.png')",
          backgroundPosition: "90% 25%, 10% 95%",
          backgroundSize: "90px 90px, 90px 90px",
          backgroundRepeat: "no-repeat",
        }}>
             
                <div className=" bg-black">
        <p className="text-white text-2xl md:text-3xl lg:text-4xl mb-2">
          Microservices Gateway
        </p>
        <span className="text-white text-sm md:text-base max-w-xl inline-block">
          Control access between services in your architecture using lightweight, IP/domain rules.
        </span>
      </div>

      <div className='relative h-100 max-w-[400px]'  style={{
            backgroundImage: "url('/Section 1/bg.png')",
           backgroundSize:"400px 300px",
             backgroundRepeat: "no-repeat",
              backgroundPosition: "60% 70%",
          }}>

             <img src="/Section 2/D1.png" className="absolute top-30 left-8 w-40"/>
        <img src="/Section 2/D2.png" className="absolute top-50 left-8 w-40"/>
        <img src="/Section 2/D3.png" className="absolute top-70 left-8 w-40"/>
        <img src="/Section 2/Line.png" className=' absolute top-35 left-20 w-80'/>
         <img src="/Section 2/SPARK-1.png" className=' absolute top-28 left-47'/>
          <img src="/Section 2/SPARK-1.png" className=' absolute top-48 left-47'/>
           <img src="/Section 2/SPARK-1.png" className=' absolute top-68 left-47'/>

      </div>
            </div>
  );
};

export default Gateway;

