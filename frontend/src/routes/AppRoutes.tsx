import { Routes, Route } from "react-router-dom";

import HomePage from "../pages/Home/HomePage";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import AdminDashboard from "../pages/Dashboard/AdminDashboard";
import AgentDashboard from "../pages/Dashboard/AgentDashboard";
import UserDashboard from "../pages/Dashboard/UserDashboard";
import PropertiesPage from "../pages/Properties/PropertiesPage";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
       <Route
        path="/admin"
        element={<AdminDashboard />}
      />
      <Route
  path="/agent"
  element={<AgentDashboard />}
/>
      <Route
  path="/user"
  element={<UserDashboard />}
/>
<Route
  path="/properties"
  element={<PropertiesPage />}
/>
    </Routes>
  );
};

export default AppRoutes;