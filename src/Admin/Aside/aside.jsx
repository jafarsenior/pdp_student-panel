import React, { useState, useEffect, useMemo } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, User, LogOut, Settings } from "lucide-react";
import {
  IoHome,
  IoBriefcase,
  IoNewspaper,
  IoCall,
  IoPeople,
  IoInformationCircle,
  IoFileTrayStacked,
} from "react-icons/io5";

const Aside = ({ sidebarOpen, dropdownOpen, setDropdownOpen }) => {
  const [userInfo, setUserInfo] = useState({
    name: "Foydalanuvchi",
    surname: "",
    group: "",
    role: "",
    password: "",
  });

  const API_URL = "https://68f20236b36f9750deeb0f1b.mockapi.io/users/";

  useEffect(() => {
    const stored = localStorage.getItem("userData");
    if (stored) {
      const localUser = JSON.parse(stored);

      if (localUser.id) {
        fetch(`${API_URL}${localUser.id}`)
          .then((res) => res.json())
          .then((data) => {
            const userData = Array.isArray(data) ? data[0] : data;
            if (userData) {
              setUserInfo(userData);
              localStorage.setItem("userData", JSON.stringify(userData));
            }
          })
          .catch((err) =>
            console.error("Foydalanuvchini API orqali olishda xato:", err)
          );
      } else {
        setUserInfo(localUser);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userData");
    window.location.href = "/";
  };

  // 🔹 Barcha menyular ro‘yxati
  const menuItems = [
    { id: "asosiy", name: "Asosiy", icon: IoHome, to: "/mainAdmin/asosiy" },
    {
      id: "bizHaqimizda",
      name: "Biz Haqimizda",
      icon: IoInformationCircle,
      to: "/mainAdmin/biz-haqimizda",
    },
    {
      id: "portal",
      name: "Fikr-mulohaza",
      icon: IoFileTrayStacked,
      to: "/mainAdmin/fikrMulohaza",
    },
    {
      id: "opportunities",
      name: "Imkoniyatlar",
      icon: IoBriefcase,
      hasDropdown: true,
      dropdownItems: [
        {
          id: "davomatTeacher",
          name: "Davomat Teacher",
          to: "/mainAdmin/davomatTeacher",
        },
        { id: "lessonData", name: "Lesson Data", to: "/mainAdmin/lessonData" },
        { id: "delete", name: "Delete", to: "/mainAdmin/delete" },
      ],
    },
    {
      id: "news",
      name: "Yangiliklar",
      icon: IoNewspaper,
      to: "/mainAdmin/yangiliklar",
    },
    {
      id: "organizations",
      name: "Davomat",
      icon: IoPeople,
      to: "/mainAdmin/davomat",
    },
    {
      id: "appeals",
      name: "Murojat Uchun",
      icon: IoCall,
      to: "/mainAdmin/murojat-uchun",
    },
  ];

  // 🔹 Imkoniyatlar bo‘limi faqat parol `pdpteacher2025` bo‘lsa ko‘rinadi
  const filteredMenuItems = useMemo(() => {
    if (!userInfo.password) return menuItems;
    return userInfo.password === "pdpteacher2025"
      ? menuItems
      : menuItems.filter((item) => item.id !== "opportunities");
  }, [userInfo]);

  return (
    <div
      className={`${
        sidebarOpen ? "w-64" : "w-16"
      } bg-white shadow-lg transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">SP</span>
          </div>
          {sidebarOpen && (
            <div>
              <h1 className="font-bold text-gray-900">Sanoat Portali</h1>
              <p className="text-sm text-gray-500">Admin Panel</p>
            </div>
          )}
        </div>
      </div>

      {/* Menu */}
      <div className="flex-1 py-4 overflow-y-auto">
        {filteredMenuItems.map((item) => (
          <div key={item.id} className="mb-1">
            {!item.hasDropdown ? (
              <NavLink
                to={item.to}
                onClick={() => setDropdownOpen(null)}
                className={({ isActive }) =>
                  `w-full flex items-center px-4 py-3 text-left hover:bg-gray-100 transition-colors ${
                    isActive
                      ? "bg-blue-50 text-blue-600 border-r-2 border-blue-600"
                      : "text-gray-700"
                  }`
                }
                title={!sidebarOpen ? item.name : undefined}
              >
                <span className="text-xl mr-3">
                  <item.icon />
                </span>
                {sidebarOpen && <span className="flex-1">{item.name}</span>}
              </NavLink>
            ) : (
              <>
                <button
                  onClick={() =>
                    setDropdownOpen(dropdownOpen === item.id ? null : item.id)
                  }
                  className={`w-full flex items-center px-4 py-3 text-left hover:bg-gray-100 transition-colors ${
                    dropdownOpen === item.id
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700"
                  }`}
                >
                  <span className="text-xl mr-3">
                    <item.icon />
                  </span>
                  {sidebarOpen && (
                    <>
                      <span className="flex-1">{item.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          dropdownOpen === item.id ? "rotate-180" : ""
                        }`}
                      />
                    </>
                  )}
                </button>

                {dropdownOpen === item.id && sidebarOpen && (
                  <div className="bg-gray-50 border-l-2 border-blue-100">
                    {item.dropdownItems.map((subItem) => (
                      <NavLink
                        key={subItem.id}
                        to={subItem.to}
                        className={({ isActive }) =>
                          `block w-full text-left px-12 py-2 text-sm hover:bg-gray-200 transition-colors border-l-2 ${
                            isActive
                              ? "bg-blue-100 text-blue-600 border-blue-400"
                              : "text-gray-600 border-transparent"
                          }`
                        }
                      >
                        {subItem.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>

      {/* Footer / User Info */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-gray-600" />
          </div>

          {sidebarOpen && (
            <div className="flex-1">
              <p className="font-medium text-gray-900">
                {userInfo.name || "Ism"} {userInfo.surname || "Familiya"}
              </p>
              <p className="text-sm text-gray-500">
                {userInfo.role === "teacher"
                  ? "O‘qituvchi"
                  : userInfo.role === "student"
                  ? "Talaba"
                  : userInfo.role === "admin"
                  ? "Administrator"
                  : userInfo.group
                  ? `${userInfo.group}-guruh`
                  : "Foydalanuvchi"}
              </p>
            </div>
          )}
        </div>

        {sidebarOpen && (
          <div className="mt-3 flex space-x-2">
            <NavLink
              to="/mainAdmin/settings"
              className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900"
            >
              <Settings className="w-4 h-4" />
              <span>Sozlamalar</span>
            </NavLink>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 text-sm text-gray-600 hover:text-gray-900"
            >
              <LogOut className="w-4 h-4" />
              <span>Chiqish</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Aside;
