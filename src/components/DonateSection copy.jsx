import React from 'react'

function DonateSection() {
  return (
    <>
    <section className="w-full bg-[#FF4D4D] py-4 px-6">
  <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-8">
    
    {/* Left Side: Text */}
    <div className="flex-1 text-center lg:text-left max-w-xl">
      <h2 className=" text-2xl sm:text-3xl  md:text-4xl font-bold text-white">
        Be the Reason <br /> Someone Smiles 😊 Today!
      </h2>
      <p className="mt-4 text-white/90 text-[11px] sm:text-sm md:text-base mx-6 sm:mx-0">
        Your generosity can change lives every donation brings hope, support,
        and a brighter future. Give today and make a difference!
      </p>
      <button className="mt-6 bg-white text-red-500 px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-gray-100 transition">
        Donate Now
      </button>
    </div>

    {/* Right Side: Phones */}
    <div className="flex-1 flex justify-center items-end gap-6 w-full border-b-4 border-red-800">
      {/* Back Phone */}
      <img
        src="/public/aykays-images/iphone-14-short.png"
        alt="Phone short"
        className="w-32 sm:w-40 md:w-48 lg:w-56 object-contain relative z-0 translate-x-3"
      />
      {/* Front Phone */}
      <img
        src="/public/aykays-images/iphone-14.png"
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