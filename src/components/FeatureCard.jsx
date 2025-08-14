import React from "react";

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-[#F2F2F2] rounded-2xl shadow-md border-l-2 border-t-2 border-gray-50 p-6">
      
      <h3 className="font-semibold text-md sm:text-lg text-gray-800 text-center tracking-tight">{icon} {title}</h3>
      <p className="text-gray-600 text-[10px] sm:text-sm text-center">{description}</p>
    </div>
  );
}

export default FeatureCard;
