import {
  LayoutDashboard,
  Building2,
  Users,
  UserCheck,
  BarChart3,
  Settings,
  LogOut,
} from "lucide-react";

const AdminSidebar = () => {
  return (
    <div className="w-64 h-screen bg-slate-900 text-white fixed">

      <div className="p-6">
        <h1 className="text-2xl font-bold">
          Estate Admin
        </h1>
      </div>

      <nav className="mt-10">

        <a
          href="/admin"
          className="flex items-center gap-3 p-4 hover:bg-slate-800"
        >
          <LayoutDashboard />
          Dashboard
        </a>

        <a
          href="/admin/properties"
          className="flex items-center gap-3 p-4 hover:bg-slate-800"
        >
          <Building2 />
          Properties
        </a>

        <a
          href="/admin/agents"
          className="flex items-center gap-3 p-4 hover:bg-slate-800"
        >
          <UserCheck />
          Agents
        </a>

        <a
          href="/admin/users"
          className="flex items-center gap-3 p-4 hover:bg-slate-800"
        >
          <Users />
          Users
        </a>

        <a
          href="/admin/analytics"
          className="flex items-center gap-3 p-4 hover:bg-slate-800"
        >
          <BarChart3 />
          Analytics
        </a>

        <a
          href="/admin/settings"
          className="flex items-center gap-3 p-4 hover:bg-slate-800"
        >
          <Settings />
          Settings
        </a>

      </nav>

    </div>
  );
};

export default AdminSidebar;