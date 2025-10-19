import React, { useState } from "react";
import { Menu } from "lucide-react";
import { Aside } from "../Aside/index.js";
import { Outlet } from "react-router-dom";


const Main = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [dropdownOpen, setDropdownOpen] = useState(null);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <Aside
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        dropdownOpen={dropdownOpen}
        setDropdownOpen={setDropdownOpen}
      />

      {/* Main Content Area - Outlet will render here */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <div className="bg-white shadow-sm border-b p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h2 className="text-xl font-semibold text-gray-900">Admin Panel</h2>
            </div>
          </div>
        </div>

        {/* Content Area - This is where Outlet content will appear */}
        <div className="flex-1">
          {/* Outlet component will be rendered by React Router here */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Main;