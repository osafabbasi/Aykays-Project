import React from 'react'

function DonateSection() {
  return (
    <>
    <section className="w-full bg-[#FF4D4D] pt-4 px-6">
  <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-8">
    
    {/* Left Side: Text */}
    <div className="flex-1 text-center lg:text-left max-w-xl">
      <h2 className=" text-2xl sm:text-3xl  md:text-4xl font-bold text-white">
        Join The Fun  - Download <br /> MyBindle Now! 
      </h2>
      <p className="mt-4 text-white/90 text-[11px] sm:text-sm md:text-base mx-6 sm:mx-0">
       Your Social Network, Your Way
Download MyBindle Now and Be a Part of a Community That’s Always Evolving!
      </p>
      {/* icons part */}
     <div className="flex flex-wrap gap-4 py-4">
      {/* Google Play Button */}
      <a
        href="#"
        className="flex items-center bg-white  px-4 py-2 rounded-xl shadow-md hover:opacity-90 transition"
      >
        {/* Google Play Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="30 336.7 120.9 129.2"
          className="w-6 h-6 mr-3"
        >
          <path
            fill="#FFD400"
            d="M30,336.7v129.2l77.6-64.6L30,336.7z"
          />
          <path
            fill="#FF3333"
            d="M107.6,401.3L30,465.9l46.2-51.9L107.6,401.3z"
          />
          <path
            fill="#48FF48"
            d="M30,336.7l46.2,51.9l31.4-35.3L30,336.7z"
          />
          <path
            fill="#3BCCFF"
            d="M76.2,413.9L30,465.9l77.6-64.6L76.2,413.9z"
          />
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-[10px]">GET IT ON</span>
          <span className="text-sm font-semibold">Google Play</span>
        </div>
      </a>

      {/* App Store Button */}
      <a
        href="#"
        className="flex items-center bg-white px-4 py-2 rounded-xl shadow-md hover:opacity-90 transition"
      >
        {/* Apple Icon */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="white"
          viewBox="0 0 384 512"
          className="w-6 h-6 mr-3 bg-black"
        >
          <path d="M318.7 268.7c-.2-37.5 16.4-65.6 50-86.5-18.8-27-47.4-41.9-87-45.7-36.6-3.5-76.3 21.4-90.1 21.4-14.1 0-47.7-20.9-74-20.3-54.4.8-111.4 31.9-111.4 94.8 0 30.3 11.6 62.1 26 86.6 24.1 39.1 56 82.9 96.5 81.6 23.6-.6 40.1-16.1 70.6-16.1 30.2 0 45.7 16.1 74.1 15.6 40.1-.6 69.6-39.6 93.5-78.9-2.3-1.4-42.8-16.4-43.2-52.5zm-92.9-160c24.1-29.2 22-55.4 21.4-64.7-21 1.2-45.6 14-60.1 30.8-14.8 17.2-23.4 38.2-21.6 63.9 22.9 1.8 45.8-10.9 60.3-30z"/>
        </svg>
        <div className="flex flex-col leading-tight">
          <span className="text-[10px]">Download on the</span>
          <span className="text-sm font-semibold">App Store</span>
        </div>
      </a>
    </div>
    </div>

    {/* Right Side: Phones */}
    <div className="flex-1 flex justify-center items-end gap-6 w-full ">
      {/* Back Phone */}
      <img
        src="/public/aykays-images/lastphoneshort.png"
        alt="Phone short"
        className="w-32 sm:w-40 md:w-48 lg:w-56 object-contain relative z-0 translate-x-3"
      />
      {/* Front Phone */}
      <img
        src="/public/aykays-images/lastphone.png"
        alt="Phone"
        className="w-36 sm:w-44 md:w-52 lg:w-64 object-contain relative z-10 -translate-x-3"
      />
    </div>
  </div>
</section>

    </>
  )
}

export default DonateSection