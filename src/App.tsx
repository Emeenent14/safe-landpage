// src/App.tsx
import React from "react";
import Hero from "./components/hero";
import Navbar from "./components/navbar";
import Relativehero from "./components/relativehero";


const App: React.FC = () => {

  const features = [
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
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
    <Navbar />
        {/* Hero */}
    <Hero />
    {/* Problem → Solution Card */}
    <Relativehero />
      {/* Features */}
      <section className="bg-white px-6 py-16 mx-0">
        <h3 className=" text-center text-sm text-[#2A8E9A] tracking-tight font-semibold pb-4">WHAT WE OFFER</h3>
        <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
           <div className="grid grid-cols-2 gap-4 max-w-4xl mx-auto p-4">
              {/* First two cards on the top row */}
              {features.slice(0, 2).map((feature, idx) => (
                <div key={idx} className="px-6 py-24 bg-[#F1F6F7] rounded-lg shadow-sm hover:shadow-md transition">
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-gray-600 mt-2">{feature.desc}</p>
                </div>
              ))}
              
              {/* Third card spanning full width on bottom row */}
              <div className="col-span-2 px-6 py-24 bg-[#F1F6F7] rounded-lg shadow-sm hover:shadow-md transition">
                <h3 className="font-semibold text-lg">{features[2].title}</h3>
                <p className="text-gray-600 mt-2">{features[2].desc}</p>
              </div>
            </div>
      </section>

      {/* CTA */}
      <section className="bg-[#023347] text-white px-24 py-20">
        <h6 className="font-semibold text-sm text-[#2A8E9A]">STEPS</h6>
        <h2 className="text-3xl font-bold">Ready to Trade Without Fear?</h2>
        <p className="mt-4 max-w-xl">
          Join SafeSwap today and make trust the default for your online deals.
        </p>
              <div className="flex space-x-5 py-14 ">
                <div className="bg-[#0B3A4F] w-full h-10 rounded-md  ">one </div>
                <div className="bg-[#0B3A4F] w-full h-10 rounded-md">one </div>
                <div className="bg-[#0B3A4F] w-full h-10 rounded-md">one </div>
                
              </div>
      </section>

      <section className="flex flex-col items-center p-24 ">
        <h6 className="font-semibold text-sm text-[#2A8E9A]">OUR MISSION</h6>
        <h1 className="font-semibold text-4xl text-center py-4">We've helped <br/>innovative companies</h1>
        <p className="text-center text-gray-600 font-semibold tracking-tight"> Our soul purpose is to strengthen the trust  in online trsansactions <br/>to make it a place where people are not scared </p>

        <div className="flex space-x-20 my-6 py-6 ">
          <div className="flex flex-col items-center text-center space-y-3 ">
            <h1 className="font-semibold text-5xl">25%</h1>
            <h6 className=' font-semibold text-sm text-gray-600'>Revenue business</h6>
          </div>
            <div className="flex flex-col items-center text-center space-y-3 ">
            <h1 className="font-semibold text-5xl">180k</h1>
            <h6 className=' font-semibold text-sm text-gray-600'>Revenue business</h6>
          </div>
            <div className="flex flex-col items-center text-center space-y-3 ">
            <h1 className="font-semibold text-5xl">10+</h1>
            <h6 className=' font-semibold text-sm text-gray-600'>Revenue business</h6>
          </div>
        </div>

        <div className="my-6 w-full  ">
            <h6 className="font-semibold text-sm text-[#2A8E9A] text-center">CHOOSE PLAN:</h6>
            <div className="flex space-x-4 w-ful">
              <div className=" flex-1 bg-[#EFF5F5] p-12 my-10 rounded-2xl">plus </div>
              <div className="flex-1 bg-[#2A8E9E] p-12 my-10 rounded-2xl">premium</div>
            </div>
        </div>
      </section >
      

      <section className="flex justify-between px-20 bg-[#013347] text-gray-200 mx-28 rounded-2xl">
        <div className="flex flexx-col">
            <h6 className="font-semibold text-sm text-[#2A8E9A]">STEPS</h6>
            <h2 className="text-3xl font-bold">Ready to levl up your payment process?</h2>
            <p className="mt-4 max-w-xl">
              Join SafeSwap today and make trust the default for your online deals.
            </p>
        </div>
        <div className=""> hi arigato</div>
      </section>

      {/* Footer */}
      <footer className="bg-[#2A8E9E] text-center py-6 text-gray-500 text-sm border-t border-gray-200">
        © {new Date().getFullYear()} SafeSwap. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
