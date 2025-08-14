import React from "react";

function InstallApp() {
  return (
    <section className="w-full bg-[#F2F2F2] py-6 px-4 md:px-8 lg:px-16">
      {/* Title */}
      <div className="text-center">
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#222222]">
          How to Install Our App
        </h2>
        <p className="mt-2 text-sm md:text-base text-gray-600 font-medium">
          Getting started is quick and easy! Follow these simple steps to install
          and start using MyBindle today.
        </p>
      </div>

      {/* Step Numbers */}
      <div className="flex justify-center items-center mt-10 space-x-8 text-lg md:text-xl font-semibold">
        <div className="flex items-center space-x-2">
          <span className="text-red-500">01</span>
          <span className="w-16 md:w-44 h-[1px] bg-gray-300"></span>
        </div>
        <span className="text-gray-900">02</span>
        <span className="w-16 md:w-44 h-[1px] bg-gray-300"></span>
        <span className="text-gray-900">03</span>
      </div>

      {/* Step Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
        {/* Step 1 */}
        <div className=" shadow-md border-l-2 border-t-2 border-gray-50  rounded-xl p-6 text-center">
          <h3 className="text-lg md:text-xl font-semibold text-[#222222]">
            Download
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Open Play Store or App Store
          </p>
        </div>

        {/* Step 2 */}
        <div className=" shadow-md border-l-2 border-t-2 border-gray-50  rounded-xl p-6 text-center">
          <h3 className="text-lg md:text-xl font-semibold text-[#222222]">
            Install App
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            The app will install automatically.
          </p>
        </div>

        {/* Step 3 */}
        <div className=" shadow-md border-l-2 border-t-2 border-gray-50  rounded-xl p-6 text-center">
          <h3 className="text-lg md:text-xl font-semibold text-[#222222]">
            Ready to Use
          </h3>
          <p className="mt-2 text-sm text-gray-600">
            Sign up or log in to start exploring!
          </p>
        </div>
      </div>
    </section>
  );
}

export default InstallApp;
