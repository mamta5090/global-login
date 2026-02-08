import React from 'react';
import { IoKeyOutline } from "react-icons/io5";
import { PiDotsThreeOutlineFill } from "react-icons/pi";
import { TfiLayoutLineSolid } from "react-icons/tfi";

import { RiDeleteBin6Line } from "react-icons/ri";
import { RxQuestionMarkCircled } from "react-icons/rx";
import { MdOutlineModeEdit } from "react-icons/md";

const Track = () => {
  return (
    <div className="min-h-screen w-full bg-black p-4 md:p-6">
      {/* Heading */}
      <h2 className="text-3xl md:text-5xl font-semibold text-center bg-gradient-to-r from-pink-500 to-blue-500 text-transparent bg-clip-text mb-10">
        Why Use This Platform?
      </h2>

      {/* Main Card */}
      <div className="w-full flex flex-col lg:flex-row justify-center items-center bg-[#1a1a1a]/60 backdrop-blur-md rounded-2xl p-6 gap-10">
        {/* Left Section */}
        <div className="relative w-full lg:w-1/2 min-h-[300px] md:min-h-[450px] bg-no-repeat bg-right bg-contain px-4"
          style={{ backgroundImage: "url('/icons/TAB 2.png')", backgroundSize: 'cover' }}
        >
          {/* Icons on Left */}
         <div className=" absolute top-4 sm:top-10 left-2 sm:left-4 flex flex-col gap-8 sm:gap-10 z-10">
  {/* First Icon Set */}
  <div className="flex flex-col items-start">
    <div className="bg-[#1a1a1a] p-1 rounded-full border border-gray-600 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center">
      <img src="/icons/correct.png" alt="cross" className="w-4 h-4 sm:w-6 sm:h-6" />
    </div>
    <div className="bg-[#1a1a1a] p-3 sm:p-4 rounded-lg border border-gray-600 text-white text-xl sm:text-2xl w-16 h-16 sm:w-20 sm:h-20 ml-2 sm:ml-4 backdrop-blur-sm flex items-center justify-center">
    <RiDeleteBin6Line />
    </div>
  </div>

  {/* Second Icon Set */}
  <div className="flex flex-col items-start">
    <div className="bg-[#1a1a1a] p-1 rounded-full border border-gray-600 w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center">
      <img src="/icons/correct.png" alt="cross" className="w-4 h-4 sm:w-6 sm:h-6" />
    </div>
    <div className="bg-[#1a1a1a] p-3 sm:p-4 rounded-lg border border-gray-600 text-white text-xl sm:text-2xl w-16 h-16 sm:w-20 sm:h-20 ml-2 sm:ml-4 backdrop-blur-sm flex items-center justify-center">
    <RxQuestionMarkCircled />
    </div>
  </div>
</div>


          {/* Icons on Right */}
          <div className=" absolute bottom-40 right-3 flex flex-col items-center  z-5">
            <div className="bg-[#1a1a1a] p-1 rounded-full border border-gray-600 w-10 h-10 flex items-center justify-center ml-15">
              <img src="/icons/correct.png" alt="cross" className="w-6 h-6" />
            </div>
            <div className="bg-[#1a1a1a] p-4 rounded-lg border border-gray-600 text-white w-20 h-20 flex flex-col items-center justify-center backdrop-blur-md">
         
           <MdOutlineModeEdit />
            </div>
          </div>
        </div>

        {/* Right Section - Text */}
        <div className="w-full lg:w-1/2 max-w-md px-2 md:px-0">
          <div className="p-4 rounded-xl">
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

export default Track;
