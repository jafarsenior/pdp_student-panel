import React, { useEffect, useState } from "react";

const DavomatTeacher = () => {
  const [subject, setSubject] = useState("");
  const [teacher, setTeacher] = useState("");
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [saved, setSaved] = useState(false);

  // MockAPI URL
  const USERS_API = "https://68f20236b36f9750deeb0f1b.mockapi.io/users";
  const ATTENDANCE_API = "https://68f20236b36f9750deeb0f1b.mockapi.io/attendance";

  // Studentlarni olish
  useEffect(() => {
    fetch(USERS_API)
      .then(res => res.json())
      .then(data => {
        const studentsData = data.filter(u => u.role === "student");
        setStudents(studentsData);
        // Dastlabki attendance false
        const initialAttendance = {};
        studentsData.forEach(s => {
          initialAttendance[s.userid] = false;
        });
        setAttendance(initialAttendance);
      })
      .catch(err => console.error(err));
  }, []);

  // Attendance toggle
  const toggleAttendance = (userid) => {
    setAttendance(prev => ({
      ...prev,
      [userid]: !prev[userid],
    }));
  };

  // Saqlash
  const handleSave = async () => {
    if (!subject || !teacher) {
      alert("Iltimos, fan va o‘qituvchini tanlang!");
      return;
    }

    try {
      // Har bir student uchun MockAPI attendancega yuborish
      for (let student of students) {
        await fetch(ATTENDANCE_API, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            userid: student.userid,
            name: student.name,
            fan: subject,
            oqituvchi: teacher,
            sana: new Date().toLocaleDateString(),
            send: attendance[student.userid], // true = Yo‘q, false = Bor
          }),
        });
      }

      // Davomatlar history localStoragega
      const attendanceData = students.map(s => ({
        userid: s.userid,
        name: s.name,
        status: attendance[s.userid] ? "Yo‘q" : "Bor",
      }));

      const newRecord = {
        fan: subject,
        oqituvchi: teacher,
        sana: new Date().toLocaleDateString(),
        davomat: attendanceData,
      };

      const oldData = JSON.parse(localStorage.getItem("davomatlar")) || [];
      localStorage.setItem("davomatlar", JSON.stringify([newRecord, ...oldData]));

      setSaved(true);
      alert("Davomat muvaffaqiyatli saqlandi ✅");
    } catch (err) {
      console.error(err);
      alert("Xatolik yuz berdi: " + err.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">
        O‘qituvchi Yo‘qlama Sahifasi
      </h1>

      {/* Tanlash joyi */}
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6 mb-8">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block font-medium mb-2 text-gray-700">Fan nomi:</label>
            <select
              value={subject}
              onChange={e => setSubject(e.target.value)}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
            >
              <option value="">-- Tanlang --</option>
              <option value="Soliq">Soliq</option>
              <option value="Informatika">Informatika</option>
              <option value="Matematika">Matematika</option>
              <option value="Ingliz tili">Ingliz tili</option>
            </select>
          </div>

          <div>
            <label className="block font-medium mb-2 text-gray-700">O‘qituvchi:</label>
            <select
              value={teacher}
              onChange={e => setTeacher(e.target.value)}
              className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-blue-400"
            >
              <option value="">-- Tanlang --</option>
              <option value="Aliyev Anvar">Aliyev Anvar</option>
              <option value="Rasulova Mohira">Rasulova Mohira</option>
              <option value="Karimov Shavkat">Karimov Shavkat</option>
              <option value="Tursunova Dilnoza">Tursunova Dilnoza</option>
            </select>
          </div>
        </div>
      </div>

      {/* Yo‘qlama jadvali */}
      <div className="max-w-3xl mx-auto bg-white shadow-md rounded-xl p-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">O‘quvchilar ro‘yxati</h2>

        <table className="w-full border-collapse text-sm md:text-base">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 w-16">#</th>
              <th className="border p-2 text-left">Ism Familiya</th>
              <th className="border p-2 text-center w-32">Davomat</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s, i) => (
              <tr key={s.userid} className="hover:bg-gray-50">
                <td className="border p-2 text-center">{i + 1}</td>
                <td className="border p-2">{s.name}</td>
                <td className="border p-2 text-center">
                  <button
                    onClick={() => toggleAttendance(s.userid)}
                    className={`px-4 py-2 rounded-lg font-medium text-white transition-all duration-200 ${
                      attendance[s.userid]
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                  >
                    {attendance[s.userid] ? "Yo‘q" : "Bor"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="text-right mt-6">
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Saqlash
          </button>
        </div>
      </div>

      {saved && (
        <p className="text-center text-green-600 font-medium mt-4">
          Davomat ma’lumotlari saqlandi. “Davomat” sahifasida ko‘rish mumkin ✅
        </p>
      )}
    </div>
  );
};

export default DavomatTeacher;
