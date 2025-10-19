import React, { useEffect, useState } from "react";

const BizHaqimizda = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await fetch("https://68f20236b36f9750deeb0f1b.mockapi.io/users");
        if (!res.ok) throw new Error("Serverda xatolik yuz berdi");
        const data = await res.json();

        // faqat o'qituvchilarni filter qilamiz
        const teacherList = data.filter((u) => u.role === "teacher");
        setTeachers(teacherList);
      } catch (err) {
        alert("Ma'lumotlarni yuklashda xatolik: " + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-xl text-blue-600">
        Ma’lumotlar yuklanmoqda...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-700">
        O‘qituvchilar haqida ma’lumot
      </h1>

      {teachers.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          Hozircha o‘qituvchilar ro‘yxati mavjud emas.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {teachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 flex flex-col items-center text-center border border-gray-100"
            >
              <img
                src={
                  teacher.image ||
                  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                }
                alt={teacher.name}
                className="w-24 h-24 rounded-full mb-4 border-4 border-blue-100 object-cover"
              />
              <h2 className="text-xl font-semibold text-gray-900 mb-1">
                {teacher.name} {teacher.surname}
              </h2>
              <p className="text-blue-600 text-sm font-medium mb-2">
                {teacher.subject || "Fan ma’lumoti kiritilmagan"}
              </p>
              <p className="text-gray-600 text-sm">
                <span className="font-semibold">Guruh:</span>{" "}
                {teacher.group || "—"}
              </p>
              <p className="text-gray-600 text-sm">
                <span className="font-semibold">Rol:</span> {teacher.role}
              </p>
              <p className="text-gray-600 text-sm">
                <span className="font-semibold">Email:</span>{" "}
                {teacher.contact || "—"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BizHaqimizda;
