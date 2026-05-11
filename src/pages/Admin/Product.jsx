import React from "react";

export default function Product({ products, setProducts, categories }) {

  function handleSubmit(e) {
    e.preventDefault();
    let data = {
      name: e.target[0].value,
      poster: e.target[1].value,
      price: e.target[2].value,
      category: e.target[3].value
    }
    setProducts([...products, data]);
    e.target.reset(); // Clear the form after submission
  }


  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div id="productHeader" className="flex flex-col gap-1">
        <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Product Management</h2>
        <p className="text-sm text-gray-500 font-medium">Add, track, and manage your inventory items with ease.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Form Section - Now on the left */}
        <div id="productForm" className="w-full lg:w-[350px] p-6 bg-gray-50/50 rounded-2xl border border-gray-100 sticky top-24">
          <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-6">Add New Product</h3>
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Product Name</span>
              <input 
                type="text" 
                placeholder="e.g. Wireless Mouse"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#7367F0]/20 focus:border-[#7367F0] transition-all"
                required
              />
            </div>
            
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Poster URL</span>
              <input 
                type="text" 
                placeholder="https://images.unsplash.com/..."
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#7367F0]/20 focus:border-[#7367F0] transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Price ($)</span>
              <input 
                type="number" 
                placeholder="0.00"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#7367F0]/20 focus:border-[#7367F0] transition-all"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Category</span>
              <div className="relative">
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#7367F0]/20 focus:border-[#7367F0] transition-all appearance-none cursor-pointer">
                 {
                  categories.map((category, index) => (
                    <option key={index} value={category.name}>{category.name}</option>
                  ))
                 }
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                </div>
              </div>
            </div>

            <button className="w-full mt-2 px-8 py-3 bg-gradient-to-r from-[#7367F0] to-[#9e95f5] text-white font-bold rounded-xl shadow-lg shadow-[#7367F0]/20 hover:shadow-xl hover:shadow-[#7367F0]/30 hover:-translate-y-0.5 transition-all duration-300">
              Add This Product
            </button>
          </form>
        </div>

        {/* List Section - Now on the right */}
        <div id="productList" className="flex-1 overflow-hidden rounded-2xl border border-gray-100 shadow-sm bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50 border-b border-gray-100">
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Product Info</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">
                {products.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-6 py-24 text-center text-gray-400 font-medium">
                      <div className="flex flex-col items-center gap-2">
                        <svg className="w-12 h-12 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
                        <p>No products added yet.</p>
                      </div>
                    </td>
                  </tr>
                ) : (
                  products.map((product, index) => (
                    <tr key={index} className="hover:bg-gray-50/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 flex-shrink-0">
                            <img src={product.poster} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                          </div>
                          <span className="font-semibold text-gray-800">{product.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 rounded-full bg-[#7367F0]/10 text-[#7367F0] text-[10px] font-bold uppercase tracking-wider">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-gray-700">
                        ${parseFloat(product.price).toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="p-2 text-gray-400 hover:text-[#7367F0] hover:bg-[#7367F0]/10 rounded-lg transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>
                          <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
