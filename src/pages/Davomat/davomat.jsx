import React, { useEffect, useState } from "react";

const Davomat = () => {
  const [davomatlar, setDavomatlar] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("davomatlar")) || [];
    setDavomatlar(stored);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-blue-700 text-center mb-8">
        📋 Davomat Ma’lumotlari
      </h1>

      {davomatlar.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          Hozircha hech qanday davomat ma’lumoti mavjud emas.
        </p>
      ) : (
        <div className="space-y-8">
          {davomatlar.map((item, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-xl p-6 border border-gray-200"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-800">{item.fan}</h2>
                  <p className="text-gray-600 mt-1">
                    <span className="font-medium">O‘qituvchi:</span> {item.oqituvchi}
                  </p>
                </div>
                <p className="text-gray-500 mt-2 md:mt-0">
                  <span className="font-medium">Sana:</span> {item.sana}
                </p>
              </div>

              <table className="w-full border-collapse text-sm md:text-base">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border p-2 w-16">#</th>
                    <th className="border p-2 text-left">Ism Familiya</th>
                    <th className="border p-2 text-center w-32">Holat</th>
                  </tr>
                </thead>
                <tbody>
                  {item.davomat.map((d, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="border p-2 text-center">{i + 1}</td>
                      <td className="border p-2">{d.name}</td>
                      <td className="border p-2 text-center">
                        {d.status === "Bor" ? (
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">✅ Bor</span>
                        ) : (
                          <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full font-medium">❌ Yo‘q</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Davomat;
