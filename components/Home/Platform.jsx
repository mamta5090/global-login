// import React from 'react';
// import { IoKeyOutline } from "react-icons/io5";
// import { IoIosRemoveCircleOutline } from "react-icons/io";
// import { PiDotsThreeOutlineFill } from "react-icons/pi";
// import { TfiLayoutLineSolid } from "react-icons/tfi";

// const Platform = () => {
//   return (
//     <div className="w-full bg-[#0d0d0d] py-16 px-4 md:px-10">
//       {/* Heading */}
//       <h2 className="text-3xl md:text-5xl font-semibold text-center bg-gradient-to-r from-pink-500 to-blue-500 text-transparent bg-clip-text mb-10">
//         Why Use This Platform?
//       </h2>

//       {/* Main Container */}
//      <div className="max-w-8xl flex flex-col md:flex-row items-center bg-black/30 backdrop-blur-md rounded-2xl p-6 min-h-120 mb-11 transform transition scale-y-120">

//         {/* Left Side Icons */}
//         <div className="flex flex-col items-center gap-6">
//           <div className="bg-[#1a1a1a] p-3 rounded-full border border-gray-600 text-white text-3xl">
//             <IoIosRemoveCircleOutline />
//           </div>
//           <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-600 text-white text-2xl">
//             <IoKeyOutline />
//           </div>
//         </div>

//         {/* Center Image */}
//         <div className="relative w-full md:w-[400px]">
//           <img
//             src="/icons/TAB 1.png"
//             alt="Tablet UI Preview"
//             className="w-full object-contain"
//           />
//         </div>

//         {/* Right Side Icons + Text */}
//         <div className="flex flex-col items-center md:items-start text-center md:text-left gap-6 w-full md:w-[350px]">
//           {/* Icons */}
//           <div className="flex flex-col items-center gap-6">
//             <div className="bg-[#1a1a1a] p-3 rounded-full border border-gray-600 text-white text-3xl">
//               <IoIosRemoveCircleOutline />
//             </div>
//             <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-600 text-white text-xl flex flex-col items-center">
//               <PiDotsThreeOutlineFill />
//               <TfiLayoutLineSolid />
//             </div>
//           </div>

//           {/* Text Content */}
//           <div>
//             <h3 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-pink-500 to-blue-500 text-transparent bg-clip-text mb-2">
//               No Auth Setup Required
//             </h3>
//             <p className="text-gray-400 text-sm md:text-base">
//               Skip the complexity of OAuth, API tokens, and login systems.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Platform;



import React from 'react';
import { IoKeyOutline } from "react-icons/io5";
import { PiDotsThreeOutlineFill } from "react-icons/pi";
import { TfiLayoutLineSolid } from "react-icons/tfi";


const Platform = () => {
  return (
    <div className='min-h-screen w-full bg-black p-4 md:p-6'>
      <h2 className="text-3xl md:text-5xl font-semibold text-center bg-gradient-to-r from-pink-500 to-blue-500 text-transparent bg-clip-text mb-10">
        Why Use This Platform?
      </h2>

      {/* Main Card */}
      <div className="relative w-full flex flex-col lg:flex-row justify-center items-center bg-[#1a1a1a]/60 backdrop-blur-md rounded-2xl p-6 gap-10 transition duration-300 ease-in-out">

        {/* Left Section */}
        <div
          className=' relative w-full lg:w-2/3 flex justify-between items-center bg-no-repeat bg-contain bg-right min-h-[300px] md:min-h-[470px] px-4'
          style={{
            backgroundImage: "url('/icons/TAB 1.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Left Icons */}
          <div className="absolute top-36 lg:left-72 sm:left-48 flex flex-col gap-8 z-10">
            <div className="flex flex-col items-start">
              <div className="bg-[#1a1a1a] p-1 rounded-full border border-gray-600 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center">
                <img src="/icons/cross.png" alt="cross" className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div className="bg-[#1a1a1a] p-3 sm:p-4 rounded-lg border border-gray-600 text-white text-xl sm:text-2xl w-16 h-16 sm:w-20 sm:h-20 ml-2 sm:ml-4 backdrop-blur-sm flex items-center justify-center">
                <IoKeyOutline className="rotate-[220deg]" />
              </div>
            </div>
          </div>

          {/* Right Icons */}
          <div className="absolute bottom-36 right-0 flex flex-col items-center z-10">
        <div className='ml-14'>
              <div className="bg-[#1a1a1a] p-1 rounded-full border border-gray-600 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center">
              <img src="/icons/cross.png" alt="cross" className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
        </div>
            <div className="bg-[#1a1a1a] p-3 sm:p-4 rounded-lg border border-gray-600 text-white w-16 h-16 sm:w-20 sm:h-20 flex flex-col items-center justify-center backdrop-blur-md">
              <PiDotsThreeOutlineFill className="text-base sm:text-xl" />
              <TfiLayoutLineSolid className="text-base sm:text-xl mt-1" />
            </div>
          </div>
        </div>

        {/* Right Section - Text */}
        <div className='w-full lg:w-1/2 max-w-md px-2 md:px-0'>
          <div className='p-4 rounded-xl'>
            <h3 className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-pink-500 to-blue-500 text-transparent bg-clip-text mb-2">
              No Auth Setup Required
            </h3>
            <p className="text-gray-400 text-sm md:text-base">
              Skip the complexity of OAuth, API tokens, and login systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Platform;
