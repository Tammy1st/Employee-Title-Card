import React from 'react'

const Card2 = ({quote}) => {
  return (
    <div className="flex w-full max-w-3xl min-h-[200px]">
   {/* Left blue section */}
      <div className="bg-blue-500 text-white w-[44%] p-5 rounded-l-lg">

        <h2 className="text-3xl font-normal mb-4">
          {quote.name}
        </h2>

        <p className="text-lg text-blue-100">
         {quote.title}
        </p>

      </div>

      {/* Right white section */}
      <div className="bg-white border border-gray-300 w-[56%] p-10 rounded-r-full flex items-center">

        <p className="text-lg leading-relaxed text-gray-900">
         {quote.bio}
        </p>

      </div>

    </div>
  );
};

  


export default Card2