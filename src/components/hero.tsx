const hero = () => {
  return (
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

  )
}

export default hero