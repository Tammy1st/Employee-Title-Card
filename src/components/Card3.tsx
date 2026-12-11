import React from 'react'

const Card3 = ({ quote }) => {
    return (
        <div className=" w-[750px] ">
            <div className="bg-rose-400 text-white rounded-1xl rounded-tl-lg  rounded-tr-lg rounded-br-lg p-8 text-center text-2xl "> {quote.bio}

            </div>

            <div className="bg-rose-100 w-56 border-2 border-rose-400 rounded-b-2xl p-4">
                <h2 className="bg-rose-100 text-rose-700 text-3xl">{quote.name}
                </h2>

                <p className=" text-rose-500 text-xl">
                    {quote.title} </p>

            </div>

        </div>
    );
}



export default Card3