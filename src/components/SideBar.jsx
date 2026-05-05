import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function SideBar() {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/admin/', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { name: 'Product', path: '/admin/Product', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' },
    { name: 'Category', path: '/admin/Category', icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' },
    { name: 'Orders', path: '/admin/Orders', icon: 'M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' },
  ];

  return (
    <aside className="w-64 min-h-screen bg-white border-r border-gray-100 flex flex-col shadow-sm">
      <div id="logo" className="h-16 flex items-center px-6 border-b border-gray-50">
        <div className="flex items-center gap-3">
          <img className="w-8 h-8" src="/public/InvenTrack.png" alt="Logo" />
          <span className="text-xl font-bold text-gray-800 tracking-tight">Inven<span className="text-[#7367F0]">Track</span></span>
        </div>
      </div>
      
      <div className="flex-1 py-6 px-4 space-y-1">
        <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">Main Menu</p>
        <ul className="space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                    isActive
                      ? 'bg-gradient-to-r from-[#7367F0] to-[#9e95f5] text-white shadow-md shadow-[#7367F0]/30'
                      : 'text-gray-600 hover:bg-[#7367F0]/5 hover:text-[#7367F0]'
                  }`}
                >
                  <svg 
                    className={`w-5 h-5 transition-colors ${isActive ? 'text-white' : 'text-gray-400 group-hover:text-[#7367F0]'}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                  </svg>
                  <span className="font-medium">{item.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="p-4 border-t border-gray-50">
        <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#7367F0] flex items-center justify-center text-white font-bold">
            A
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-bold text-gray-800 truncate">Admin User</p>
            <p className="text-xs text-gray-500 truncate">admin@inventrack.com</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
