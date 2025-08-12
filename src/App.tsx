// src/App.tsx
import React from "react";

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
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

        {/* Hero */}
    <section className="bg-[#F1F6F7] border-b border-gray-200 pb-32">
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Build Trust in Every Transaction
            </h1>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              SafeSwap secures your funds until both sides deliver — no more ghosting, no more fraud.
            </p>
            <button className="bg-[#2A8E9A] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-cyan-700 transition-colors">
              Get Started
            </button>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="SafeSwap Dashboard"
              className="rounded-xl shadow-xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>

    {/* Problem → Solution Card */}
    <section className="relative -mt-20 px-6 mb-20">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-12">
          <span className="text-sm text-[#2A8E9A] tracking-tight font-semibold inline-block pb-4">FUTURE PAYMENTS</span>
          <div className="flex justify-between pb-10 ">
             <h2 className="text-4xl font-semibold text-gray-900 mb-4 spacing-">Everyday we save the world with secure transactions</h2>
             <p className="text-gray-600 tracking-tight pl-20"> this ios another text that is supposed to be the description of the items that 
              are the content of the text that i typed earlier
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center md:text-left">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 mx-auto md:mx-0">
                <span className="text-red-600 text-xl">⚠️</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">The Problem</h2>
              <p className="text-gray-600 leading-relaxed">
                Online deals often rely on blind trust. Buyers fear losing money. Freelancers fear being ghosted after delivering work.
              </p>
            </div>
            
            <div className="text-center md:text-left">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto md:mx-0">
                <span className="text-green-600 text-xl">✅</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Solution</h2>
              <p className="text-gray-600 leading-relaxed">
                SafeSwap acts as a secure escrow layer — holding funds until both sides meet their obligations.
              </p>
            </div>

          <div className="text-center md:text-left">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-4 mx-auto md:mx-0">
                <span className="text-red-600 text-xl">⚠️</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">The Problem</h2>
              <p className="text-gray-600 leading-relaxed">
                Online deals often rely on blind trust. Buyers fear losing money. Freelancers fear being ghosted after delivering work.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>

      {/* Features */}
      <section className="bg-white px-6 py-16">
        <span className=" text-center text-sm text-[#2A8E9A] tracking-tight font-semibold inline-block pb-4">WHAT WE OFFER</span>
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Escrow-Based Transactions",
              desc: "Funds stay locked until both parties agree.",
            },
            {
              title: "Multi-Role Support",
              desc: "Flows for buyers, sellers, freelancers & clients.",
            },
            {
              title: "Real-Time Deal Tracking",
              desc: "See exactly where your transaction stands.",
            },
          ].map((feature, idx) => (
            <div key={idx} className="p-6 border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition">
              <h3 className="font-semibold text-lg">{feature.title}</h3>
              <p className="text-gray-600 mt-2">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-blue-600 text-white text-center px-6 py-20">
        <h2 className="text-3xl font-bold">Ready to Trade Without Fear?</h2>
        <p className="mt-4 max-w-xl mx-auto">
          Join SafeSwap today and make trust the default for your online deals.
        </p>
        <button className="mt-6 bg-white text-blue-600 px-6 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition">
          Sign Up
        </button>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm border-t border-gray-200">
        © {new Date().getFullYear()} SafeSwap. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
