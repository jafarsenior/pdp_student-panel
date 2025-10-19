import React, { useEffect, useState } from "react";

const Delete = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null); // tanlangan user (ko‘rish yoki o‘zgartirish)
  const [editMode, setEditMode] = useState(false);
  const [loading, setLoading] = useState(true);

  // 🔹 API dan foydalanuvchilarni olish
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch("https://68f20236b36f9750deeb0f1b.mockapi.io/users");
        const data = await res.json();
        setUsers(data);
      } catch (err) {
        console.error("Ma’lumotlarni yuklashda xatolik:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  // 🔹 O‘chirish
  const handleDelete = async (id) => {
    if (!window.confirm("Haqiqatan ham o‘chirmoqchimisiz?")) return;
    try {
      await fetch(`https://68f20236b36f9750deeb0f1b.mockapi.io/users/${id}`, {
        method: "DELETE",
      });
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      alert("O‘chirishda xatolik yuz berdi");
    }
  };

  // 🔹 Tahrirlashni saqlash
  const handleSave = async () => {
    try {
      await fetch(`https://68f20236b36f9750deeb0f1b.mockapi.io/users/${selectedUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(selectedUser),
      });
      setUsers(
        users.map((u) => (u.id === selectedUser.id ? selectedUser : u))
      );
      setEditMode(false);
      setSelectedUser(null);
    } catch (err) {
      alert("Tahrirlashda xatolik yuz berdi");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-blue-600 text-lg">
        Ma’lumotlar yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-8">
        Foydalanuvchilarni boshqarish
      </h1>

      {users.length === 0 ? (
        <p className="text-center text-gray-600">Ma’lumotlar mavjud emas.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-4 py-2 text-left">Ism</th>
                <th className="px-4 py-2 text-left">Familiya</th>
                <th className="px-4 py-2 text-left">Rol</th>
                <th className="px-4 py-2 text-left">Guruh</th>
                <th className="px-4 py-2 text-left">Aloqa</th>
                <th className="px-4 py-2 text-center">Amallar</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr
                  key={u.id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="px-4 py-2">{u.name}</td>
                  <td className="px-4 py-2">{u.surname}</td>
                  <td
                    className={`px-4 py-2 font-medium ${
                      u.role === "teacher" ? "text-green-600" : "text-blue-600"
                    }`}
                  >
                    {u.role}
                  </td>
                  <td className="px-4 py-2">{u.group || "—"}</td>
                  <td className="px-4 py-2">{u.contact || "—"}</td>
                  <td className="px-4 py-2 flex justify-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedUser(u);
                        setEditMode(false);
                      }}
                      className="px-3 py-1 bg-yellow-400 text-white rounded-lg hover:bg-yellow-500"
                    >
                      Ko‘rish
                    </button>
                    <button
                      onClick={() => {
                        setSelectedUser(u);
                        setEditMode(true);
                      }}
                      className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                    >
                      O‘zgartirish
                    </button>
                    <button
                      onClick={() => handleDelete(u.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                      O‘chirish
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 🔹 Modal oynasi */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold text-blue-700 mb-4">
              {editMode ? "Ma’lumotni tahrirlash" : "Foydalanuvchi ma’lumoti"}
            </h2>

            <div className="space-y-3">
              {["name", "surname", "role", "group", "contact"].map((field) => (
                <div key={field}>
                  <label className="block text-sm font-medium text-gray-600 capitalize">
                    {field}
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      value={selectedUser[field] || ""}
                      onChange={(e) =>
                        setSelectedUser({
                          ...selectedUser,
                          [field]: e.target.value,
                        })
                      }
                      className="w-full border rounded-lg px-3 py-2"
                    />
                  ) : (
                    <p className="text-gray-800">
                      {selectedUser[field] || "—"}
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400"
              >
                Bekor qilish
              </button>

              {editMode && (
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Saqlash
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Delete;
