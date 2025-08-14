import React from 'react'
import FeatureCard from './FeatureCard';


function Features() {
    const features = [
  {
    icon: "🔥",
    title: "Seamless Connections",
    description:
      "Stay in touch with friends, family, and like-minded people with just a tap.",
  },
  {
    icon: "📸",
    title: "Share Your Story",
    description:
      "Upload photos, videos, and updates to let the world know what's happening in your life.",
  },
  {
    icon: "💬",
    title: "Real-Time Chat",
    description:
      "Whether it's a DM or a group conversation, connect instantly with smooth, lightning-fast messaging.",
  },
  {
    icon: "🔒",
    title: "Privacy First",
    description:
      "Your data, your control. We prioritize your privacy with world-class security.",
  },
  {
    icon: "🌐",
    title: "Discover & Explore",
    description:
      "Find trending content, join communities, and follow pages that match your interests.",
  },
  {
    icon: "💼",
    title: "Grow Your Business",
    description:
      "Use our platform to market your brand, connect with customers, and build meaningful relationships.",
  },
];
  return (

   <>
   
   <div className='h-auto w-full bg-[#F2F2F2] mt-20 sm:mt-0 md:mt-32'>
    
       <div className=' h-[30%] w-full z-0 -mt-4 sm:mt-6 text-center'>
        {/* here text parent */}
        <h2 className='font-bold text-[5vw] sm:text-4xl pt-16 text-[#222222]'>Features That Keep You Hooked!</h2>
        <p className='font-semibold text-[clamp(0.5rem,0.8rem,3vw)] sm:text-sm pt-3 text-[#282722]'>Meet, Chat, Share – Anytime, Anywhere!</p>
       </div>
        {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 px-16">
        {features.map((feature, idx) => (
          <FeatureCard
            key={idx}
            icon={feature.icon}
            title={feature.title}
            description={feature.description}
          />
        ))}
      </div>
   </div>

   
   </>
  )
}

export default Features