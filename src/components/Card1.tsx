import React from 'react'

const Card1 = ({quote}) => {
  return (
    <div className="w-96 rounded-lg overflow-hidden border border-gray-300 shadow-sm">
        {/* Top Section */}
      <div className="bg-cyan-600 p-6 text-white">
        <p className="text-base leading-7">
          {quote.name}
        </p>
      </div>
         {/* Bottom Section */}
      <div className="bg-gray-100 p-5 text-center">
        <h2 className="text-2xl text-cyan-800">
          {quote.title}
        </h2>

        <p className="text-lg text-gray-400 mt-2">
         {quote.bio}
        </p>
      </div>

    </div>
  );
};



export default Card1