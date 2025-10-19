import React from "react";
import {
  createBrowserRouter,
  RouterProvider,
  Navigate,
} from "react-router-dom";

import { MainAdmin } from "../Admin/Main/index";
import { Asosiy } from "../pages/Asosiy/index";
import { BizHaqimizda } from "../pages/BizHaqimizda/index";
import { FikrMulohaza } from "../pages/fikrMulohaza/index";


import { Yangiliklar } from "../pages/Yangiliklar";
import { Davomat } from "../pages/Davomat";
import { MurojatUchun } from "../pages/MurojatUchun";
import { Loading } from "../pages/Loading";
import { NotFound } from "../pages/NotFound";

// Imkoniyatlar sahifalari
import DavomatTeacher from "../pages/Imkoniyatlar/DavomatTeacher/davomatTeacher";
import LessonData from "../pages/Imkoniyatlar/LessonData/lessonData";
import Delete from "../pages/Imkoniyatlar/Delete/Delete";



import { Settings } from "../pages/settings/index";

// 🔹 Register sahifasi
import { Register } from "../pages/Auth/Register/index";

// 🔹 Login sahifasi
import { Login } from "../pages/Auth/Login/index";

const AppRoutes = () => {
  const router = createBrowserRouter([


// Register sahifasi birinchi chiqadi
    { path: "/", element: < Register /> },

// 🔹 Login sahifasi
    { path: "/login", element: <Login /> },

    {
      path: "/mainAdmin",
      element: <MainAdmin />, // <Header>, <Footer>, <Outlet>
      children: [
        { index: true, element: <Navigate to="portal-haqida" replace /> },

        { path: "asosiy", element: <Asosiy /> },
        { path: "biz-haqimizda", element: <BizHaqimizda /> },
        { path: "fikrMulohaza", element: <FikrMulohaza /> },

        // Imkoniyatlar nested routes

        { path: "davomatTeacher", element: <DavomatTeacher /> },
        { path: "lessonData", element: <LessonData /> },
        { path: "delete", element: <Delete /> },

        
        { path: "yangiliklar", element: <Yangiliklar /> },
        { path: "davomat", element: <Davomat /> },
        { path: "murojat-uchun", element: <MurojatUchun /> },
        { path: "loading", element: <Loading /> },
        { path: "*", element: <NotFound /> },
        { path: "settings", element: <Settings /> },

      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRoutes;
