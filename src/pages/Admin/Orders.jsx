import React from "react";
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css'; 

export default function Order({ orders, setOrders }) {
  function handleSubmit(e) {
    e.preventDefault();
    let data = {
      customerName: e.target[0].value,
      productName: e.target[1].value,
      quantity: e.target[2].value,
      orderDate: e.target[3].value,
    };
    setOrders([...orders, data]);
    e.target.reset(); // Clear the form after submission
  }


  function handleUpdate(id,e){
    e.preventDefault();
    let new_data={
      customerName:e.target[0].value,
      productName:e.target[1].value,
      quantity:e.target[2].value,
      orderDate:e.target[3].value,
    }

   


    setOrders(orders.map((order) => order.id === id ? new_data : order));

    e.target.reset(); 
    
  }

   function handleDelete(id)
    {
      setOrders(orders.filter((order) => order.id !== id));
    }

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header Section */}
      <div id="OrderHeader" className="relative overflow-hidden p-8 rounded-3xl bg-gradient-to-br from-[#7367F0] to-[#9e95f5] text-white shadow-xl shadow-[#7367F0]/20">
        <div className="relative z-10">
          <h2 className="text-3xl font-extrabold tracking-tight mb-2">
            Order Management
          </h2>
          <p className="text-white/80 font-medium max-w-md">
            Streamline your inventory workflow. Add, track, and manage your customer orders with precision.
          </p>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-[-20%] right-[-5%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-20%] left-[-5%] w-48 h-48 bg-black/10 rounded-full blur-2xl"></div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        {/* Form Section */}
        <div
          id="OrderForm"
          className="w-full lg:w-[380px] p-8 bg-white rounded-3xl border border-gray-100 shadow-2xl shadow-gray-200/50 sticky top-24 transition-all hover:shadow-[#7367F0]/5"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-[#7367F0]/10 rounded-xl">
              <svg className="w-5 h-5 text-[#7367F0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 tracking-tight">
              Create New Order
            </h3>
          </div>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-[0.1em] ml-1">
                Customer Name
              </label>
              <input
                type="text"
                placeholder="e.g. Satyam Rana"
                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7367F0]/10 focus:border-[#7367F0] transition-all duration-300 placeholder:text-gray-300"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-black text-gray-400 uppercase tracking-[0.1em] ml-1">
               Product Name
              </label>
              <input
                type="text"
                placeholder="e.g. Wireless Mouse"
                className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7367F0]/10 focus:border-[#7367F0] transition-all duration-300 placeholder:text-gray-300"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-[0.1em] ml-1">
                 Quantity
                </label>
                <input
                  type="number"
                  placeholder="0"
                  className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7367F0]/10 focus:border-[#7367F0] transition-all duration-300 placeholder:text-gray-300"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[11px] font-black text-gray-400 uppercase tracking-[0.1em] ml-1">
                  Order Date
                </label>
                <input 
                  type="date" 
                  className="w-full px-5 py-4 rounded-2xl border border-gray-100 bg-gray-50/50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7367F0]/10 focus:border-[#7367F0] transition-all duration-300 cursor-pointer" 
                  required
                />
              </div>
            </div>

            <button className="w-full mt-4 px-8 py-4 bg-gradient-to-r from-[#7367F0] to-[#8c82f2] text-white font-bold rounded-2xl shadow-xl shadow-[#7367F0]/30 hover:shadow-2xl hover:shadow-[#7367F0]/40 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300">
              Confirm Order
            </button>
          </form>
        </div>

        {/* List Section */}
        <div
          id="OrderList"
          className="flex-1 bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-200/40 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
            <h3 className="font-bold text-gray-800">Recent Transactions</h3>
            <span className="px-3 py-1 bg-white border border-gray-100 rounded-full text-[11px] font-bold text-gray-500 shadow-sm">
              {orders.length} Total Orders
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                    Customer Details
                  </th>
                  <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                    Product
                  </th>
                  <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                    Quantity
                  </th>
                  <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest">
                    Date
                  </th>
                  <th className="px-8 py-5 text-[11px] font-black text-gray-400 uppercase tracking-widest text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-50">
                {orders.length === 0 ? (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-8 py-32 text-center"
                    >
                      <div className="flex flex-col items-center gap-4 max-w-xs mx-auto animate-pulse">
                        <div className="p-6 bg-gray-50 rounded-full border border-dashed border-gray-200">
                          <svg
                            className="w-12 h-12 text-gray-300"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.5"
                              d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                            />
                          </svg>
                        </div>
                        <div className="space-y-1">
                          <p className="font-bold text-gray-800">No orders found</p>
                          <p className="text-sm text-gray-400">Start by adding your first customer order using the form on the left.</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  orders.map((order, index) => (
                    <tr
                      key={index}
                      className="hover:bg-[#F8F7FA] transition-colors group"
                    >
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7367F0]/20 to-[#7367F0]/5 flex items-center justify-center text-[#7367F0] font-bold text-sm">
                            {order.customerName.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-bold text-gray-800 group-hover:text-[#7367F0] transition-colors">
                            {order.customerName}
                          </span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="inline-flex items-center px-3 py-1.5 rounded-xl bg-[#7367F0]/5 text-[#7367F0] text-xs font-bold border border-[#7367F0]/10">
                          {order.productName}
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-2">
                          <span className="font-black text-gray-700">{order.quantity}</span>
                          <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Units</span>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <span className="text-sm font-semibold text-gray-500 bg-gray-100 px-3 py-1 rounded-lg">
                          {order.orderDate}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-right">
                        <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <Popup position={"left center"} trigger={<button className="p-2.5 text-gray-400 hover:text-[#7367F0] hover:bg-white hover:shadow-lg rounded-xl transition-all active:scale-95">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                            </svg>
                          </button>}>
                            <div id="updateform">
                              <form onSubmit={(e)=>handleUpdate(order.id,e)} >
                                <div>
                                  <label htmlFor="customerName">Customer Name</label>
                                  <input type="text" id="customerName" name="customerName" />
                                </div>
                                <div>
                                  <label htmlFor="productName">Product Name</label>
                                  <input type="text" id="productName" name="productName" />
                                </div>
                                <div>
                                  <label htmlFor="quantity">Quantity</label>
                                  <input type="text" id="quantity" name="quantity" />
                                </div>
                                <div>
                                  <label htmlFor="orderDate">Order Date</label>
                                  <input type="text" id="orderDate" name="orderDate" />
                                </div>
                                <button type="submit">Update</button>
                              </form>
                            </div>
                          </Popup>
                          <Popup trigger={ <button className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-white hover:shadow-lg rounded-xl transition-all active:scale-95">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>} position={"bottom center"} >
                            <div id="deleteform">
                              <h3>Are you sure you want to delete this order?</h3>
                              <button onClick={() => handleDelete(order.id)}>Delete</button>
                            </div>


                          </Popup>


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
