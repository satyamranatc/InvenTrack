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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left space-y-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#7367F0]/10 border border-[#7367F0]/20 text-[#7367F0] text-xs font-semibold uppercase tracking-wider">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7367F0] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7367F0]"></span>
                </span>
                New: Smart Stock Predictions
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 tracking-tight leading-[1.1]">
                The Inventory <br />
                Management <br />
                <span className="text-[#7367F0]">System By InvenTrack</span>
              </h1>
              
              <p className="text-xl text-gray-600 font-medium max-w-xl leading-relaxed">
                Your One-Stop Solution for seamless warehouse operations, real-time tracking, and automated stock optimization.
              </p>

              {/* Quick Action Form Section */}
              <div className="bg-white p-2 rounded-2xl border border-gray-100 shadow-xl shadow-[#7367F0]/5 flex items-center max-w-lg">
                <input 
                  type="text" 
                  placeholder="Enter tracking ID..." 
                  className="flex-1 px-6 py-4 bg-transparent focus:outline-none text-gray-700"
                />
                <button className="px-6 py-4 bg-[#7367F0] text-white font-bold rounded-xl hover:bg-[#5e50ee] transition-all">
                  Track Now
                </button>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link 
                  to="/admin" 
                  className="px-8 py-4 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-all"
                >
                  Go to Dashboard
                </Link>
                <button className="flex items-center gap-2 text-gray-600 font-bold hover:text-[#7367F0] transition-colors">
                  <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  </div>
                  Watch Demo
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="relative mx-auto max-w-2xl rounded-3xl border border-gray-200 bg-white p-3 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                 <div className="bg-gray-50 rounded-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=2000" 
                      alt="Warehouse Dashboard Preview" 
                      className="w-full h-full object-cover opacity-90"
                    />
                 </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#7367F0]/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-400/10 rounded-full blur-2xl"></div>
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
