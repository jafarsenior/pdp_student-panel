import React, { useState } from "react";
import { Star } from "lucide-react";

const FikrMulohaza = () => {
  const [teacher, setTeacher] = useState("");
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [feedbacks, setFeedbacks] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (teacher === "" || rating === 0 || comment.trim() === "") {
      alert("Iltimos, o‘qituvchini tanlang, baho qo‘ying va fikr yozing!");
      return;
    }

    const newFeedback = {
      id: Date.now(),
      teacher,
      rating,
      comment,
      date: new Date().toLocaleDateString(),
    };

    setFeedbacks([newFeedback, ...feedbacks]);
    setTeacher("");
    setRating(0);
    setComment("");
  };

  // Fikr yuborish formasi
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-700">
        O‘qituvchilar haqida fikr bildirish
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto bg-white rounded-2xl shadow-md p-6 space-y-4 border border-gray-100"
      >
        {/* O‘qituvchini tanlash */}
        <div>
          <label className="text-gray-700 font-medium mb-2 block">
            O‘qituvchini tanlang:
          </label>
          <select
            value={teacher}
            onChange={(e) => setTeacher(e.target.value)}
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">-- Tanlang --</option>
            <option value="Aliyev Anvar">Aliyev Anvar (Matematika)</option>
            <option value="Tursunova Dilnoza">Tursunova Dilnoza (Ingliz tili)</option>
            <option value="Karimov Shavkat">Karimov Shavkat (Fizika)</option>
            <option value="Rasulova Mohira">Rasulova Mohira (Informatika)</option>
          </select>
        </div>

        {/* Baholash */}
        <div>
          <p className="text-gray-700 font-medium mb-2">Darsni baholang:</p>
          <div className="flex space-x-2">
            {[1, 2, 3, 4, 5].map((num) => (
              <Star
                key={num}
                size={32}
                className={`cursor-pointer transition ${
                  num <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                }`}
                onClick={() => setRating(num)}
              />
            ))}
          </div>
        </div>

        {/* Fikr yozish */}
        <div>
          <label className="text-gray-700 font-medium mb-2 block">Fikringiz:</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows="4"
            className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Masalan: O‘qituvchi mavzuni juda tushunarli tushuntirdi..."
          ></textarea>
        </div>

        {/* Yuborish tugmasi */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Fikrni yuborish
        </button>
      </form>

      {/* Fikrlar ro‘yxati */}
      <div className="max-w-3xl mx-auto mt-10 space-y-4">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Bildirilgan fikrlar:
        </h2>
        {feedbacks.length === 0 ? (
          <p className="text-gray-500 text-center">Hozircha fikrlar yo‘q.</p>
        ) : (
          feedbacks.map((fb) => (
            <div
              key={fb.id}
              className="bg-white border border-gray-100 shadow-sm rounded-xl p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-blue-700">{fb.teacher}</h3>
                <span className="text-sm text-gray-500">{fb.date}</span>
              </div>

              <div className="flex mb-2">
                {[...Array(fb.rating)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              <p className="text-gray-700">{fb.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FikrMulohaza;
