import React from 'react'

export default function Category({categories, setCategories}) {
  function handleSubmit(e) {
    e.preventDefault();
    let data = {
      name: e.target[0].value,
    };
    setCategories([...categories, data]);
    e.target.reset();
  }
  
  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header Section */}
      <div id="categoryHeading" className="relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-[#7367F0] to-[#9e95f5] text-white shadow-xl shadow-[#7367F0]/20">
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold tracking-tight mb-2">Category Management</h2>
          <p className="text-white/80 font-medium max-w-md">Add, track, and manage your inventory categories with ease.</p>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-[-20%] right-[-5%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20%] left-[-5%] w-48 h-48 bg-black/10 rounded-full blur-2xl"></div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Form Section */}
        <div id="categoryForm" className="w-full lg:w-[380px] p-8 bg-white rounded-3xl border border-gray-100 shadow-2xl shadow-gray-200/50 sticky top-24 transition-all hover:shadow-[#7367F0]/5">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-[#7367F0]/10 rounded-xl">
              <svg className="w-5 h-5 text-[#7367F0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 tracking-tight">
              Create New Category
            </h3>
          </div>

          <form onSubmit={handleSubmit} className='flex flex-col gap-6'>
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-[0.1em] ml-1">
                Category Name
              </label>
              <input 
                type="text" 
                placeholder='e.g. Electronics' 
                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7367F0]/10 focus:border-[#7367F0] transition-all duration-300 placeholder:text-gray-300"
                required
              />
            </div>
            <button className="w-full mt-2 px-8 py-4 bg-gradient-to-r from-[#7367F0] to-[#8c82f2] text-white font-bold rounded-2xl shadow-xl shadow-[#7367F0]/30 hover:shadow-2xl hover:shadow-[#7367F0]/40 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300">
              Add Category
            </button>
          </form>
        </div>

        {/* List Section */}
        <div id="categoryList" className="flex-1 w-full grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {categories.length === 0 ? (
            <div className="col-span-full py-20 bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40 text-center flex flex-col items-center justify-center gap-4">
               <div className="p-6 bg-gray-50 rounded-full border border-dashed border-gray-200">
                <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <div className="space-y-1">
                <p className="font-bold text-gray-800">No categories found</p>
                <p className="text-sm text-gray-400">Start by creating your first category.</p>
              </div>
            </div>
          ) : (
            categories.map((category, index) => {
              return (
                <div key={index} className="group p-6 bg-white rounded-3xl border border-gray-100 shadow-lg shadow-gray-200/30 hover:shadow-xl hover:shadow-[#7367F0]/10 transition-all hover:-translate-y-1 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7367F0]/20 to-[#7367F0]/5 flex items-center justify-center text-[#7367F0] font-bold text-lg">
                      {category.name.charAt(0).toUpperCase()}
                    </div>
                    <p className="font-bold text-gray-800 group-hover:text-[#7367F0] transition-colors">{category.name}</p>
                  </div>
                  <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all opacity-0 group-hover:opacity-100">
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                  </button>
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}
