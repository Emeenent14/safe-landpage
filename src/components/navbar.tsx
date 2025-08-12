import React from 'react'

const Navbar = () => {
  return (
      <nav className="w-full flex justify-between items-center px-16 py-4 ">
        <div className="">
          <div className="flex items-center gap-2">
            {/*<div className="w-8 h-8 bg-gray-300 rounded"></div>*/}
            <span className="font-bold text-lg pr-20 text-[#052135]">SafeSwap</span>
            <div className="flex space-x-8">
                <a href="#features" className="text-[#052135] hover:text-blue-400  font-semibold">Features</a>
                <a href="#how-it-works" className="text-[#O52135] hover:text-blue-400 font-semibold">How it Works</a>
                <a href="#testimonials" className="text-[#052135] hover:text-blue-400 font-semibold">Reviews</a>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
            <button className=" text-white px-4 py-2 rounded-lg border-2 border-[#2A8E9A] hover:bg-[#2A8E9A]-700 transition ">
              Login
            </button>
            <button className="bg-[#2A8E9A] text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Sign Up
            </button>
           
        </div>
      </nav>
  )
}

export default Navbar