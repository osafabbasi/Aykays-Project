import React from 'react';

function Testimonials() {
  const reviews = [
    {
      stars: 5,
      text: "This platform changed the way I stay in touch with my friends and family. The interface is smooth, and I love how easy it is to share my moments!",
      name: "Emily R",
      country: "USA",
      img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8d29tYW4lMjBmYWNlfGVufDB8fDB8fHww"
    },
    {
      stars: 5,
      text: "Finally, a social network that understands what I need! The privacy features are a game-changer, and I feel safer sharing my life online.",
      name: "Amit K",
      country: "India",
      img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      stars: 5,
      text: "I joined just to explore, but now I can’t imagine my day without it. The real-time chat and engaging communities make every interaction special!",
      name: "Sophie M",
      country: "Spain",
      img: "https://images.unsplash.com/photo-1679611978819-f10168367155?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29tYW4lMjBmYWNlfGVufDB8fDB8fHww"
    },
    {
      stars: 5,
      text: "Running my small business has never been easier! This platform helped me connect with customers, promote my products, and grow my brand",
      name: "Javier L",
      country: "Brazil",
      img: "https://plus.unsplash.com/premium_photo-1675080431524-3e7c85323972?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8bWFuJTIwZmFjZXxlbnwwfHwwfHx8MA%3D%3D"
    },{
      stars: 5,
      text: "The perfect blend of fun and functionality! Whether I want to go live, discover trending content, or just catch up with friends, everything is right here!",
      name: "Lucas T",
      country: "Canada",
      img: "https://plus.unsplash.com/premium_photo-1678703870782-918c21aac2b2?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8bWFuJTIwZmFjZXxlbnwwfHwwfHx8MA%3D%3D"
    },{
      stars: 5,
      text: "I’ve tried many social platforms, but this one truly stands out! The experience feels personal, the connections feel real, and every feature just makes sense",
      name: "Nora S",
      country: "UK",
      img: "https://plus.unsplash.com/premium_photo-1664537980500-30bb5ec506e1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d29tYW4lMjBmYWNlfGVufDB8fDB8fHww"
    },
  ];

  return (
    <section className="py-12 bg-[#F2F2F2]">
      {/* Title */}
      <h2 className="text-3xl font-semibold text-center mb-8 text-[#222222]">What Our Users Say</h2>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {reviews.map((review, index) => (
          <div key={index} className={`bg-[#F2F2F2] p-6 rounded-xl shadow-md border-l-2 border-t-2 border-gray-50 hover:shadow-lg transition ${index >= 3 ? "hidden sm:block" : ""}`}>
            {/* Stars */}
            <div className="flex mb-3">
              {Array(review.stars).fill("⭐").map((star, i) => (
                <span key={i}>{star}</span>
              ))}
            </div>

            {/* Text */}
            <p className="text-gray-700 mb-4">{review.text}</p>

            {/* User Info */}
            <div className="flex items-center gap-3">
              <img src={review.img} alt={review.name} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h4 className="font-semibold">{review.name}</h4>
                <p className="text-sm text-gray-500">{review.country}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* See More Button */}
      <div className="flex justify-center mt-8">
        <button className="px-10 py-3 text-lg text-red-500 font-semibold rounded-2xl shadow-lg border-l-3 border-t-3 border-gray-50 hover:bg-red-600 hover:text-white transition"> {/* yahan par buttin click honay par sary boxes load ho mobile ma */}
          See More
        </button>
      </div>
    </section>
  );
}

export default Testimonials;
