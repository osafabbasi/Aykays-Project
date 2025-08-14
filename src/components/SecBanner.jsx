import React from "react";

function SecBanner() {
  return (
    <div className="bg-[#F2F2F2] h-[50rem] sm:h-auto flex flex-col mt-8 md:flex-row items-center md:items-start">
      {/* Left Image Section */}
      <div className="md:w-1/2 flex justify-center order-2 md:order-1 h-[35rem] ">
        <img
          src="/public/aykays-images/Group-3.png"
          alt="mobile img"
          className="sm:h-[90%] h-[60%] mt-6 sm:mt-10 object-contain"
        />
      </div>

      {/* Right Content Section */}
      <div className="md:w-1/2 flex flex-col justify-center p-6 md:p-12 order-1 md:order-2">
        {/* Heading & Paragraph */}
        <div className="mb-8">
          <h2 className="font-semibold text-2xl md:text-5xl text-[#222222] leading-tight">
            Where Every Click <br /> Sparks A Connection!
          </h2>
          <p className="mt-4 text-gray-700 sm:text-md text-[12px]">
            A small act of kindness today can create a lifetime of impact for someone in need. Give from the heart and change a life!
          </p>
        </div>

        {/* Feature Boxes */}
        <div className="space-y-4">
          <div className="bg-white shadow-md rounded-xl p-4">
            <h3 className="font-semibold flex items-center gap-2">
              🎥 Short Videos & Reels
            </h3>
            <p className="text-gray-600 md:text-md text-[12px]">
              Share engaging, bite-sized content that keeps everyone entertained.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-4">
            <h3 className="font-semibold flex items-center gap-2">
              🔔 Smart Notifications
            </h3>
            <p className="text-gray-600  text-[12px]">
              Stay updated on what matters without the noise.
            </p>
          </div>

          <div className="bg-white shadow-md rounded-xl p-4">
            <h3 className="font-semibold flex items-center gap-2">
              👥 Interest-Based Communities
            </h3>
            <p className="text-gray-600  text-[12px]">
              Join groups and discussions that match your passion.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SecBanner;
