import React from 'react'
import { Link } from 'react-router-dom'



export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section id="heroSection" className="relative overflow-hidden pt-16 pb-20 lg:pt-24 lg:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-5">
           <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#7367F0] rounded-full blur-[120px]"></div>
           <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-400 rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7367F0]/10 border border-[#7367F0]/20 text-[#7367F0] text-xs font-semibold uppercase tracking-wider mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7367F0] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7367F0]"></span>
            </span>
            New: Smart Stock Predictions
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight mb-6">
            The Inventory Management <br />
            <span className="text-[#7367F0]">System By InvenTrack</span>
          </h1>
          
          <h2 className="text-xl lg:text-2xl text-gray-600 font-medium mb-8 max-w-3xl mx-auto leading-relaxed">
            Your One-Stop Solution for seamless warehouse operations, real-time tracking, and automated stock optimization.
          </h2>
          
          <p className="text-gray-500 mb-10 max-w-2xl mx-auto">
            Efficiently manage your inventory with our advanced dashboard. Trusted by 500+ businesses globally to streamline their supply chain.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              to="/admin" 
              className="px-8 py-4 bg-[#7367F0] text-white font-bold rounded-xl shadow-xl shadow-[#7367F0]/30 hover:bg-[#5e50ee] hover:-translate-y-1 transition-all duration-300"
            >
              Get Started for Free
            </Link>
            <button className="px-8 py-4 bg-white text-gray-700 font-bold rounded-xl border border-gray-200 hover:bg-gray-50 hover:border-gray-300 transition-all duration-300">
              Watch Demo
            </button>
          </div>

          <div className="mt-16 relative mx-auto max-w-5xl rounded-2xl border border-gray-200 bg-white p-2 shadow-2xl">
             <div className="bg-gray-50 rounded-xl overflow-hidden aspect-video flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
                  alt="Warehouse Dashboard Preview" 
                  className="w-full h-full object-cover opacity-90"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="text-4xl font-bold text-[#7367F0]">99.9%</p>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Accuracy</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#7367F0]">500+</p>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Enterprises</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#7367F0]">24/7</p>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Live Support</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-[#7367F0]">10M+</p>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Items Tracked</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">Everything you need to scale</h2>
            <p className="mt-4 text-lg text-gray-600">Powerful features to help you manage inventory like a pro.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Real-time Tracking', desc: 'Monitor every item movement across multiple locations instantly.', icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
              { title: 'Smart Analytics', desc: 'Get insights into your stock turnover and demand patterns with AI.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h2a2 2 0 002-2zM9 19h10a2 2 0 002-2v-1a2 2 0 00-2-2H9m0 5V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2z' },
              { title: 'Cloud Sync', desc: 'Access your inventory data from anywhere, on any device, securely.', icon: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' },
            ].map((feature, idx) => (
              <div key={idx} className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#7367F0]/20 transition-all duration-300">
                <div className="w-12 h-12 bg-[#7367F0]/10 rounded-xl flex items-center justify-center text-[#7367F0] mb-6">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon} />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
