import React, { useState, useEffect } from 'react';
import { Plus, X, Edit2, Trash2, User, Calendar, Clock, MapPin, Book, LogOut } from 'lucide-react';

const DAYS = ['Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
const HOURS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];

const Schedule = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState('student');
  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);
  const [formData, setFormData] = useState({
    lesson: '',
    teacher: '',
    day: 'Dushanba',
    startTime: '08:00',
    endTime: '09:00',
    room: '',
    color: 'bg-blue-500'
  });

  const colors = [
    { name: 'Moviy', value: 'bg-blue-500' },
    { name: 'Yashil', value: 'bg-green-500' },
    { name: 'Binafsha', value: 'bg-purple-500' },
    { name: 'Qizil', value: 'bg-red-500' },
    { name: 'Sariq', value: 'bg-yellow-500' },
    { name: 'To\'q pushti', value: 'bg-pink-500' },
    { name: 'Ko\'k', value: 'bg-indigo-500' },
    { name: 'To\'q yashil', value: 'bg-teal-500' }
  ];

  useEffect(() => {
    checkUserAuth();
    fetchLessons();
  }, []);

  const checkUserAuth = () => {
    const userData = window.sessionStorage.getItem('currentUser');
    console.log('SessionStorage dan olingan ma\'lumot:', userData);
    if (userData) {
      try {
        const parsedUser = JSON.parse(userData);
        console.log('Parse qilingan user:', parsedUser);
        setCurrentUser(parsedUser);
        setUserRole(parsedUser.role || 'student');
      } catch (error) {
        console.error('User ma\'lumotlarini o\'qishda xatolik:', error);
        window.sessionStorage.removeItem('currentUser');
      }
    } else {
      console.log('SessionStorage da user topilmadi');
    }
  };

  const fetchLessons = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://68f20236b36f9750deeb0f1b.mockapi.io/attendance');
      if (!response.ok) throw new Error('Ma\'lumotlarni yuklashda xatolik');
      
      const data = await response.json();
      const formattedLessons = data.map(item => ({
        id: item.id,
        title: item.lesson,
        teacher: item.teacher,
        room: item.room.toString(),
        day: getDayFromDatetime(item.datatime),
        startTime: getTimeFromDatetime(item.datatime),
        endTime: getEndTimeFromDatetime(item.datatime),
        color: getRandomColor()
      }));
      
      setLessons(formattedLessons);
    } catch (error) {
      console.error('Xatolik:', error);
      alert('Ma\'lumotlarni yuklashda xatolik yuz berdi!');
    } finally {
      setLoading(false);
    }
  };

  const getDayFromDatetime = (datetime) => {
    const dayIndex = Math.floor(datetime / 10) % 6;
    return DAYS[dayIndex] || DAYS[0];
  };

  const getTimeFromDatetime = (datetime) => {
    const hourIndex = datetime % 9;
    return HOURS[hourIndex] || HOURS[0];
  };

  const getEndTimeFromDatetime = (datetime) => {
    const hourIndex = (datetime % 9) + 1;
    return HOURS[hourIndex] || HOURS[1];
  };

  const getRandomColor = () => {
    return colors[Math.floor(Math.random() * colors.length)].value;
  };

  const switchToTeacherMode = () => {
    if (!currentUser) {
      alert('Iltimos, avval tizimga kiring!');
      return;
    }

    // O'qituvchilarning maxsus paroli
    const TEACHER_PASSWORD = 'pdpteacher2025';

    if (currentUser.password === TEACHER_PASSWORD) {
      setUserRole('teacher');
      // sessionStorage ni yangilaymiz
      const updatedUser = { ...currentUser, role: 'teacher' };
      window.sessionStorage.setItem('currentUser', JSON.stringify(updatedUser));
      setCurrentUser(updatedUser);
    } else {
      alert('Sizda o\'qituvchi huquqi yo\'q! Faqat o\'qituvchi paroli bilan kirganlar o\'qituvchi panelidan foydalana oladi.');
      setUserRole('student');
    }
  };

  const handleRoleChange = (role) => {
    if (role === 'teacher') {
      switchToTeacherMode();
    } else {
      setUserRole('student');
    }
  };

  const openModal = (lesson = null) => {
    if (lesson) {
      setEditingLesson(lesson);
      setFormData({
        lesson: lesson.title,
        teacher: lesson.teacher,
        day: lesson.day,
        startTime: lesson.startTime,
        endTime: lesson.endTime,
        room: lesson.room,
        color: lesson.color
      });
    } else {
      setEditingLesson(null);
      setFormData({
        lesson: '',
        teacher: '',
        day: 'Dushanba',
        startTime: '08:00',
        endTime: '09:00',
        room: '',
        color: 'bg-blue-500'
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingLesson(null);
  };

  const createDatetime = (day, time) => {
    const dayIndex = DAYS.indexOf(day);
    const timeIndex = HOURS.indexOf(time);
    return (dayIndex * 10) + timeIndex;
  };

  const handleSubmit = async () => {
    if (!formData.lesson || !formData.teacher || !formData.room) {
      alert('Iltimos, barcha maydonlarni to\'ldiring!');
      return;
    }

    const datetime = createDatetime(formData.day, formData.startTime);

    try {
      if (editingLesson) {
        const response = await fetch(`https://68f20236b36f9750deeb0f1b.mockapi.io/attendance/${editingLesson.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            lesson: formData.lesson,
            teacher: formData.teacher,
            room: Number(formData.room),
            datatime: datetime
          })
        });

        if (!response.ok) throw new Error('Darsni yangilashda xatolik');
        
        const updatedLesson = await response.json();
        setLessons(lessons.map(l => l.id === editingLesson.id ? {
          id: updatedLesson.id,
          title: updatedLesson.lesson,
          teacher: updatedLesson.teacher,
          room: updatedLesson.room.toString(),
          day: formData.day,
          startTime: formData.startTime,
          endTime: formData.endTime,
          color: formData.color
        } : l));
      } else {
        const response = await fetch('https://68f20236b36f9750deeb0f1b.mockapi.io/attendance', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            lesson: formData.lesson,
            teacher: formData.teacher,
            room: Number(formData.room),
            datatime: datetime
          })
        });

        if (!response.ok) throw new Error('Dars qo\'shishda xatolik');
        
        const newLesson = await response.json();
        setLessons([...lessons, {
          id: newLesson.id,
          title: newLesson.lesson,
          teacher: newLesson.teacher,
          room: newLesson.room.toString(),
          day: formData.day,
          startTime: formData.startTime,
          endTime: formData.endTime,
          color: formData.color
        }]);
      }
      
      closeModal();
    } catch (error) {
      console.error('Xatolik:', error);
      alert('Darsni saqlashda xatolik yuz berdi!');
    }
  };

  const deleteLesson = async (id) => {
    if (!window.confirm('Darsni o\'chirishni xohlaysizmi?')) return;

    try {
      const response = await fetch(`https://68f20236b36f9750deeb0f1b.mockapi.io/attendance/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) throw new Error('Darsni o\'chirishda xatolik');
      
      setLessons(lessons.filter(l => l.id !== id));
    } catch (error) {
      console.error('Xatolik:', error);
      alert('Darsni o\'chirishda xatolik yuz berdi!');
    }
  };

  const getLessonsForCell = (day, hour) => {
    return lessons.filter(l => l.day === day && l.startTime === hour);
  };

  const handleLogout = () => {
    window.sessionStorage.removeItem('currentUser');
    setCurrentUser(null);
    setUserRole('student');
    alert('Tizimdan chiqdingiz!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Ma'lumotlar yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Calendar className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Dars Jadvali</h1>
            </div>
            
            <div className="flex items-center gap-3">
              {currentUser && (
                <div className="text-sm text-gray-600 mr-2">
                  <span className="font-medium">{currentUser.name} {currentUser.surname}</span>
                  <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                    {currentUser.role === 'teacher' ? 'O\'qituvchi' : 'O\'quvchi'}
                  </span>
                </div>
              )}

              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => handleRoleChange('student')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    userRole === 'student' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <User className="w-4 h-4 inline mr-1" />
                  O'quvchi
                </button>
                <button
                  onClick={() => handleRoleChange('teacher')}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    userRole === 'teacher' 
                      ? 'bg-white text-gray-900 shadow-sm' 
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <User className="w-4 h-4 inline mr-1" />
                  O'qituvchi
                </button>
              </div>

              {currentUser && (
                <button
                  onClick={handleLogout}
                  className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  title="Chiqish"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {userRole === 'teacher' && (
          <div className="mb-6">
            <button
              onClick={() => openModal()}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Plus className="w-5 h-5 mr-2" />
              Yangi dars qo'shish
            </button>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
          <div className="grid grid-cols-7 border-b bg-gray-50">
            <div className="p-3 text-sm font-semibold text-gray-600 border-r">Vaqt</div>
            {DAYS.map(day => (
              <div key={day} className="p-3 text-sm font-semibold text-gray-900 text-center border-r last:border-r-0">
                {day}
              </div>
            ))}
          </div>

          {HOURS.map(hour => (
            <div key={hour} className="grid grid-cols-7 border-b last:border-b-0">
              <div className="p-3 text-sm font-medium text-gray-700 bg-gray-50 border-r flex items-center justify-center">
                {hour}
              </div>
              {DAYS.map(day => {
                const cellLessons = getLessonsForCell(day, hour);
                return (
                  <div key={`${day}-${hour}`} className="border-r last:border-r-0 min-h-[80px] p-2 hover:bg-gray-50">
                    {cellLessons.map(lesson => (
                      <div
                        key={lesson.id}
                        className={`${lesson.color} text-white rounded-md p-2 mb-2 text-xs shadow-sm`}
                      >
                        <div className="font-semibold mb-1 flex items-center justify-between">
                          <span className="flex items-center">
                            <Book className="w-3 h-3 mr-1" />
                            {lesson.title}
                          </span>
                          {userRole === 'teacher' && (
                            <div className="flex space-x-1">
                              <button
                                onClick={() => openModal(lesson)}
                                className="p-1 hover:bg-white/20 rounded"
                              >
                                <Edit2 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => deleteLesson(lesson.id)}
                                className="p-1 hover:bg-white/20 rounded"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center">
                            <User className="w-3 h-3 mr-1" />
                            {lesson.teacher}
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {lesson.startTime}-{lesson.endTime}
                            </span>
                            <span className="flex items-center">
                              <MapPin className="w-3 h-3 mr-1" />
                              {lesson.room}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {showModal && userRole === 'teacher' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">
                {editingLesson ? 'Darsni tahrirlash' : 'Yangi dars qo\'shish'}
              </h2>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Fan nomi</label>
                <input
                  type="text"
                  value={formData.lesson}
                  onChange={(e) => setFormData({ ...formData, lesson: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Matematika"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">O'qituvchi</label>
                <input
                  type="text"
                  value={formData.teacher}
                  onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Ahmadov A."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Kun</label>
                <select
                  value={formData.day}
                  onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {DAYS.map(day => <option key={day} value={day}>{day}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Boshlanish</label>
                  <select
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {HOURS.map(hour => <option key={hour} value={hour}>{hour}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Tugashi</label>
                  <select
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {HOURS.map(hour => <option key={hour} value={hour}>{hour}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Xona</label>
                <input
                  type="text"
                  value={formData.room}
                  onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="201"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Rang</label>
                <div className="grid grid-cols-4 gap-2">
                  {colors.map(color => (
                    <button
                      key={color.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, color: color.value })}
                      className={`${color.value} h-10 rounded-md transition-transform ${
                        formData.color === color.value ? 'ring-2 ring-offset-2 ring-gray-900 scale-110' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  onClick={handleSubmit}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors font-medium"
                >
                  {editingLesson ? 'Saqlash' : 'Qo\'shish'}
                </button>
                <button
                  onClick={closeModal}
                  className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 transition-colors font-medium"
                >
                  Bekor qilish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Schedule;