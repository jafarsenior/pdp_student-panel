import { useState } from 'react';
import { UserPlus, LogIn, User, Lock, Mail, Users } from 'lucide-react';

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState('register');
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  
  const [registerData, setRegisterData] = useState({
    ism: '',
    familiya: '',
    parol: '',
    role: 'student',
    guruhRaqami: ''
  });

  const [loginData, setLoginData] = useState({
    ism: '',
    familiya: '',
    parol: '',
    role: 'student'
  });

  const handleRegisterChange = (e) => {
    const { name, value } = e.target;
    setRegisterData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegisterSubmit = async () => {
    if (!registerData.ism || !registerData.familiya || !registerData.parol) {
      alert("Iltimos, barcha majburiy maydonlarni to'ldiring!");
      return;
    }

    if (registerData.role === 'student' && !registerData.guruhRaqami) {
      alert("Iltimos, guruh raqamini kiriting!");
      return;
    }

    try {
      const response = await fetch('https://68f20236b36f9750deeb0f1b.mockapi.io/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: registerData.ism,
          surname: registerData.familiya,
          group: registerData.role === 'student' ? Number(registerData.guruhRaqami) : null,
          role: registerData.role,
          password: registerData.parol,
          attend: false
        })
      });

      if (!response.ok) throw new Error('Serverda xatolik yuz berdi');

      const userData = await response.json();

      setSuccessMessage('Ro\'yxatdan muvaffaqiyatli o\'tdingiz!');
      setShowSuccess(true);

      setTimeout(() => {
        setShowSuccess(false);
        setActiveTab('login');
      }, 2000);

      setRegisterData({
        ism: '',
        familiya: '',
        parol: '',
        role: 'student',
        guruhRaqami: ''
      });

    } catch (error) {
      alert('Xatolik yuz berdi: ' + error.message);
    }
  };

  const handleLoginSubmit = async () => {
    if (!loginData.ism || !loginData.familiya || !loginData.parol) {
      alert("Iltimos, barcha maydonlarni to'ldiring!");
      return;
    }

    try {
      const response = await fetch('https://68f20236b36f9750deeb0f1b.mockapi.io/users');
      if (!response.ok) throw new Error('Serverda xatolik yuz berdi');

      const users = await response.json();
      
      const user = users.find(u => 
        u.name === loginData.ism && 
        u.surname === loginData.familiya && 
        u.password === loginData.parol
      );

      if (user) {
        // SessionStorage ga saqlash
        const userToSave = {
          id: user.id,
          name: user.name,
          surname: user.surname,
          password: user.password,
          role: user.role || 'student',
          group: user.group
        };
        
        window.sessionStorage.setItem('currentUser', JSON.stringify(userToSave));
        console.log('User saqlandi:', userToSave);
        
        setSuccessMessage('Tizimga muvaffaqiyatli kirdingiz!');
        setShowSuccess(true);

        setTimeout(() => {
          // Asosiy sahifaga o'tish - router yo'lingizga qarab o'zgartiring
          // Agar React Router ishlatilsa:
          // window.location.href = '/mainAdmin/asosiy';
          // yoki
          window.location.href = '/mainAdmin/asosiy';
          // yoki oddiy navigate bo'lsa:
          // navigate('/mainAdmin/asosiy');
        }, 1500);
      } else {
        alert('Login, parol noto\'g\'ri! Iltimos, qaytadan tekshiring.');
      }

    } catch (error) {
      alert('Xatolik yuz berdi: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6">
            <h1 className="text-3xl font-bold text-white text-center flex items-center justify-center gap-2">
              <User className="w-8 h-8" />
              Dars Jadvali Tizimi
            </h1>
          </div>

          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-4 text-center font-semibold transition-colors relative ${
                activeTab === 'register'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <UserPlus className="w-5 h-5 inline mr-2" />
              Ro'yxatdan o'tish
              {activeTab === 'register' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600"></div>
              )}
            </button>
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-4 text-center font-semibold transition-colors relative ${
                activeTab === 'login'
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <LogIn className="w-5 h-5 inline mr-2" />
              Kirish
              {activeTab === 'login' && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-blue-600"></div>
              )}
            </button>
          </div>

          {showSuccess && (
            <div className="m-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center">
              <div className="mr-3 text-2xl">✓</div>
              <div>{successMessage}</div>
            </div>
          )}

          <div className="p-8">
            {activeTab === 'register' ? (
              <div className="space-y-5">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Yangi hisob yaratish</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    Ism *
                  </label>
                  <input
                    type="text"
                    name="ism"
                    value={registerData.ism}
                    onChange={handleRegisterChange}
                    placeholder="Ismingizni kiriting"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    Familiya *
                  </label>
                  <input
                    type="text"
                    name="familiya"
                    value={registerData.familiya}
                    onChange={handleRegisterChange}
                    placeholder="Familiyangizni kiriting"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Lock className="w-4 h-4 inline mr-1" />
                    Parol *
                  </label>
                  <input
                    type="password"
                    name="parol"
                    value={registerData.parol}
                    onChange={handleRegisterChange}
                    placeholder="Parolni kiriting"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="w-4 h-4 inline mr-1" />
                    Rol *
                  </label>
                  <select
                    name="role"
                    value={registerData.role}
                    onChange={handleRegisterChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  >
                    <option value="student">O'quvchi</option>
                    <option value="teacher">O'qituvchi</option>
                  </select>
                </div>

                {registerData.role === 'student' && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="w-4 h-4 inline mr-1" />
                      Guruh raqami *
                    </label>
                    <input
                      type="text"
                      name="guruhRaqami"
                      value={registerData.guruhRaqami}
                      onChange={handleRegisterChange}
                      placeholder="Masalan: 205"
                      className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    />
                  </div>
                )}

                <button
                  onClick={handleRegisterSubmit}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition font-semibold shadow-lg hover:shadow-xl"
                >
                  <UserPlus className="w-5 h-5 inline mr-2" />
                  Ro'yxatdan o'tish
                </button>
              </div>
            ) : (
              <div className="space-y-5">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Tizimga kirish</h2>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    Ism *
                  </label>
                  <input
                    type="text"
                    name="ism"
                    value={loginData.ism}
                    onChange={handleLoginChange}
                    placeholder="Ismingizni kiriting"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    Familiya *
                  </label>
                  <input
                    type="text"
                    name="familiya"
                    value={loginData.familiya}
                    onChange={handleLoginChange}
                    placeholder="Familiyangizni kiriting"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Lock className="w-4 h-4 inline mr-1" />
                    Parol *
                  </label>
                  <input
                    type="password"
                    name="parol"
                    value={loginData.parol}
                    onChange={handleLoginChange}
                    placeholder="Parolni kiriting"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Users className="w-4 h-4 inline mr-1" />
                    Rol (ixtiyoriy)
                  </label>
                  <select
                    name="role"
                    value={loginData.role}
                    onChange={handleLoginChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  >
                    <option value="student">O'quvchi</option>
                    <option value="teacher">O'qituvchi</option>
                  </select>
                  <p className="text-xs text-gray-500 mt-1">Rol muhim emas, parolingiz bo'yicha aniqlanadi</p>
                </div>

                <button
                  onClick={handleLoginSubmit}
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition font-semibold shadow-lg hover:shadow-xl"
                >
                  <LogIn className="w-5 h-5 inline mr-2" />
                  Kirish
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p>Tizimga kirish uchun avval ro'yxatdan o'ting</p>
        </div>
      </div>
    </div>
  );
}