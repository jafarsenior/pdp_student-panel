import React, { useEffect, useState } from "react";

const Settings = () => {
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const storedData = localStorage.getItem("userData");
    if (storedData) {
      setUserData(JSON.parse(storedData));
    }
  }, []);

  if (!userData) {
    return (
      <div className="p-6 text-center text-gray-500">
        Hech qanday foydalanuvchi ma'lumotlari topilmadi.
      </div>
    );
  }

  return (
    <div className="p-6 bg-white shadow-md rounded-xl max-w-3xl mx-auto mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Sozlamalar (Foydalanuvchi ma'lumotlari)
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.entries(userData).map(([key, value]) => (
          <div
            key={key}
            className="p-4 border rounded-lg bg-gray-50 hover:bg-gray-100 transition"
          >
            <p className="text-sm text-gray-500 capitalize">
              {key.replace(/([A-Z])/g, " $1")}
            </p>
            <p className="text-base font-medium text-gray-800">
              {value === null || value === "" ? "—" : String(value)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Settings;
