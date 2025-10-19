// components/Modal.jsx
import React from "react";
import { X, Save } from "lucide-react";

const Modal = ({
  modalType,
  formData,
  onClose,
  onSave,
  onChange
}) => {
  const handleInput = (field, lang, value) => {
    onChange(field, lang, value);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  {["uz", "ru", "en"].map((lang) => (
    <div key={lang} className="space-y-4">
      <h4
        className={`font-medium border-b pb-2 ${
          lang === "uz"
            ? "text-blue-600"
            : lang === "ru"
            ? "text-green-600"
            : "text-purple-600"
        }`}
      >
        {lang === "uz"
          ? "O'zbek tili"
          : lang === "ru"
          ? "Русский язык"
          : "English"}
      </h4>

      {/* Title bor bo‘lsa */}
      {formData?.title && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {lang === "en" ? "Title" : lang === "ru" ? "Заголовок" : "Sarlavha"}
          </label>
          <input
            type="text"
            value={formData.title?.[lang] || ""}
            onChange={(e) => handleInput("title", lang, e.target.value)}
            disabled={modalType === "view"}
            className="w-full border rounded-lg px-3 py-2 focus:ring focus:border-transparent disabled:bg-gray-100"
            placeholder={
              lang === "en"
                ? "Enter title"
                : lang === "ru"
                ? "Введите заголовок"
                : "Sarlavhani kiriting"
            }
          />
        </div>
      )}

      {/* Description bor bo‘lsa */}
      {formData?.description && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {lang === "en"
              ? "Description"
              : lang === "ru"
              ? "Описание"
              : "Tavsif"}
          </label>
          <textarea
            value={formData.description?.[lang] || ""}
            onChange={(e) => handleInput("description", lang, e.target.value)}
            disabled={modalType === "view"}
            rows={3}
            className="w-full border rounded-lg px-3 py-2 focus:ring focus:border-transparent disabled:bg-gray-100"
            placeholder={
              lang === "en"
                ? "Enter description"
                : lang === "ru"
                ? "Введите описание"
                : "Tavsifni kiriting"
            }
          />
        </div>
      )}

      {/* Data bor bo‘lsa */}
      {formData?.data && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            {lang === "en"
              ? "Data"
              : lang === "ru"
              ? "Информация"
              : "Ma'lumot"}
          </label>
          <textarea
            value={formData.data?.[lang] || ""}
            onChange={(e) => handleInput("data", lang, e.target.value)}
            disabled={modalType === "view"}
            rows={4}
            className="w-full border rounded-lg px-3 py-2 focus:ring focus:border-transparent disabled:bg-gray-100"
            placeholder={
              lang === "en"
                ? "Enter data"
                : lang === "ru"
                ? "Введите подробную информацию"
                : "Batafsil ma'lumotni kiriting"
            }
          />
        </div>
      )}
    </div>
  ))}
</div>

  );
};

export default Modal;
