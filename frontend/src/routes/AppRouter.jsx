// import { Routes, Route } from "react-router-dom";
// import MainLayout from "../layouts/MainLayout";
// import ProtectedRoute from "./ProtectedRoute";

// import Home from "../pages/home/Home";
// import Login from "../pages/auth/Login";
// import Register from "../pages/auth/Register";
// import ForgotPassword from "../pages/auth/ForgotPassword";
// import ResetPassword from "../pages/auth/ResetPassword";

// import SessionList from "../pages/public/SessionList";
// import AiChat from "../pages/public/AiChat";
// import PaymentSuccess from "../pages/payment/PaymentSuccess";
// import NotFound from "../pages/public/NotFound";

// import AdminDashboard from "../pages/dashboards/AdminDashboard";
// import MentorDashboard from "../pages/dashboards/MentorDashboard";
// import UserDashboard from "../pages/dashboards/UserDashboard";

// const AppRouter = () => {
//   return (
//     <Routes>
//       <Route element={<MainLayout />}>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/reset-password" element={<ResetPassword />} />

//         <Route path="/sessions" element={<SessionList />} />
//         <Route path="/ai-chat" element={<AiChat />} />
//         <Route path="/payment/success" element={<PaymentSuccess />} />

//         <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
//           <Route path="/dashboard/admin" element={<AdminDashboard />} />
//         </Route>

//         <Route element={<ProtectedRoute allowedRoles={["MENTOR"]} />}>
//           <Route path="/dashboard/mentor" element={<MentorDashboard />} />
//         </Route>

//         <Route element={<ProtectedRoute allowedRoles={["USER"]} />}>
//           <Route path="/dashboard/user" element={<UserDashboard />} />
//         </Route>

//         <Route path="*" element={<NotFound />} />
//       </Route>
//     </Routes>
//   );
// };

// export default AppRouter;



// src/routes/AppRouter.jsx
import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import Home from "../pages/home/Home";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import ForgotPassword from "../pages/auth/ForgotPassword";
import ResetPassword from "../pages/auth/ResetPassword";

import SessionList from "../pages/public/SessionList";
import AiChat from "../pages/public/AiChat";
import PaymentSuccess from "../pages/payment/PaymentSuccess";
import NotFound from "../pages/public/NotFound";

import AdminDashboard from "../pages/dashboards/AdminDashboard";
import MentorDashboard from "../pages/dashboards/MentorDashboard";
import UserDashboard from "../pages/dashboards/UserDashboard";

const AppRouter = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        <Route path="/sessions" element={<SessionList />} />
        <Route path="/ai-chat" element={<AiChat />} />

        {/* ✅ Stripe payment success route
            Must match backend: `${process.env.CLIENT_URL}/payment-success`
        */}
        <Route path="/payment-success" element={<PaymentSuccess />} />

        {/* If you later add a cancel page, backend should use `/payment-cancel` */}
        {/*
        <Route path="/payment-cancel" element={<PaymentCancel />} />
        */}

        {/* Protected dashboards */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
          <Route path="/dashboard/admin" element={<AdminDashboard />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["MENTOR"]} />}>
          <Route path="/dashboard/mentor" element={<MentorDashboard />} />
        </Route>

        <Route element={<ProtectedRoute allowedRoles={["USER"]} />}>
          <Route path="/dashboard/user" element={<UserDashboard />} />
        </Route>

        {/* 404 fallback */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;