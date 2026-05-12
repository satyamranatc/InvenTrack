import React, {useState,useEffect} from 'react'
import { db } from "../../firebase.js";
import { collection, addDoc } from "firebase/firestore";

import SideBar from '../../components/SideBar'

import { Routes, Route } from 'react-router-dom';

// importing the Pages
import Dashboard from './Dashboard.jsx';
import Product from './Product.jsx';
import Category from './Category.jsx';
import Orders from './Orders.jsx';

export default function Admin() {

  let [products, setProducts] = useState([
    { id: 1, name: "Smart Watch", stock: 50, unit: "Pieces" },
    { id: 2, name: "Bluetooth Headphone", stock: 75, unit: "Pieces" },
    { id: 3, name: "Wireless Charger", stock: 120, unit: "Pieces" },
    { id: 4, name: "Gaming Mouse", stock: 25, unit: "Pieces" }
  ]);
  let [categories, setCategories] = useState([
    { id: 1, name: "Electronics", count: 4 },
    { id: 2, name: "Accessories", count: 8 },
    { id: 3, name: "Audio", count: 3 },
    { id: 4, name: "Peripherals", count: 6 }
  ]);
  let [orders, setOrders] = useState([
    {
      id: 101,
      customerName: "Emily Carter",
      productName: "Smart Watch",
      quantity: 1,
      orderDate: "2023-10-26",
      status: "Pending"
    },
    {
      id: 102,
      customerName: "Michael Johnson",
      productName: "Bluetooth Headphone",
      quantity: 2,
      orderDate: "2023-10-25",
      status: "Shipped"
    },
    {
      id: 103,
      customerName: "Sarah Brown",
      productName: "Wireless Charger",
      quantity: 5,
      orderDate: "2023-10-25",
      status: "Delivered"
    },
    {
      id: 104,
      customerName: "David Wilson",
      productName: "Gaming Mouse",
      quantity: 3,
      orderDate: "2023-10-24",
      status: "Pending"
    },
    {
      id: 105,
      customerName: "Lisa Anderson",
      productName: "Smart Watch",
      quantity: 1,
      orderDate: "2023-10-23",
      status: "Delivered"
    }
  ]);

  useEffect(() => {
    async function add_to_firestore()
    {
      await addDoc(collection(db, "products"), {
        ...products
      });
    }
    add_to_firestore();
  },[]);


  return (
    <div className="flex h-screen bg-[#F8F7FA] overflow-hidden">
      {/* Sidebar is handled here inside the flex container */}
      <div className="hidden lg:block">
        <SideBar />
      </div>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header Section */}
        <header id="topBar" className="h-16 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex flex-col">
            <h2 className="text-lg font-bold text-gray-800 leading-none">InvenTrack</h2>
            <p className="text-xs text-gray-500 font-medium mt-1">Admin Dashboard</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 text-gray-400 hover:text-[#7367F0] transition-colors">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-50 border border-gray-100 rounded-lg hover:bg-gray-100 transition-all duration-200">
              <div className="w-8 h-8 rounded-full bg-[#7367F0]/10 flex items-center justify-center text-[#7367F0] font-bold text-xs">
                AD
              </div>
              <span className="text-sm font-semibold text-gray-700">Account</span>
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main id="adminContainer" className="flex-1 overflow-y-auto bg-[#F8F7FA] p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="displayPannel bg-white rounded-2xl shadow-sm border border-gray-100 min-h-[calc(100vh-10rem)] p-6 lg:p-10">
              <Routes>
                <Route path="/" element={<Dashboard orders={orders} products={products}  />} />
                <Route path="Product" element={<Product products={products} setProducts={setProducts} categories={categories} />} />
                <Route path="Category" element={<Category categories={categories} setCategories={setCategories} />} />
                <Route path="Orders" element={<Orders orders={orders} setOrders={setOrders} />} />
              </Routes>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
