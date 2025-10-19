import { useEffect, useState } from "react";
import AppRoutes from "./Routes/index.jsx";
import { Loading } from "./pages/Loading/index.js";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (token && savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
      } catch (error) {
        console.error("Error parsing user data:", error);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }

    setIsLoading(false);
  }, []);

  if (isLoading) return <Loading />; // ⏳ loading true bo‘lsa faqat Loading chiqadi

  return <AppRoutes user={user} setUser={setUser} isLoading={isLoading} />;
}

export default App;
