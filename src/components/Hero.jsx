import React from 'react'

function Hero() {
  return (
    <>
      <div className='h-[20rem] sm:h-[30rem] w-full bg-amber-800 '>
        <div className='sm:h-[30rem] h-[25rem] md:h-[38rem] w-full bg-[#FF5349]'>
          {/* navbar */}
          <div className='h-[2rem] sm:h-[4rem] w-full flex justify-center items-end'>
            <img src="/public/aykays-images/Group-2.png" alt="logo" className='sm:h-[70%] h-[6vw] object-contain mr-4' />
            <h2 className='text-white font-semibold text-md sm:text-3xl'>Mybindle</h2>
          </div>
          <div className='flex justify-evenly'>
            <div className="h-[20rem] w-[50%] sm:h-[27rem]  mt-10">
            <h1 className='text-white text-[clamp(0.7rem,5vw,3.5rem)] m-6 ml-4 font-bold tracking-tight lg:text-[4vw] lg:leading-[70px] md:text-[5vw] md:leading-[60px] sm:ml-6 md:mt-10 sm:text-[5vw] sm:mt-12' >
              Stay Connected <br />
              Stay Social <br />
              Stay you
            </h1>
            <p className='text-white sm:mx-8 mx-4 font-medium text-[2vw] sm:text-[1.5vw] md:text-[1.4vw] lg:text-[1.2vw]'>A place where friendships grow, communities thrive, and moments turn into unforgettable experiences. Whether you're looking to reconnect with old friends, build new relationships, or share what matters most to you – MyBindle is your home on the internet.</p>
            <button  className='bg-[#F2F2F2] md:p-[12px] sm:p-[7px] md:px-[29px] rounded-md sm:rounded-xl shadow-lg text-[#FF5349] font-semibold md:my-6 sm:my-4 my-4 mx-4 p-2 text-[2vw] sm:text-[1rem] md:mx-8 sm:mx-8'>Get started</button>
            </div>

            <div className='md:h-[39rem] sm:h-[30rem] mt-10 h-[20rem] w-[40%]  flex sm:items-center items-end '>
              <img src="/public/aykays-images/mobile-img.png" alt="mobile img" className='h-[82%] z-2 -mt-8 object-contain' />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Hero