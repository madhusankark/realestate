import {
  LayoutDashboard,
  Heart,
  MessageSquare,
  User,
  Settings,
  LogOut,
} from "lucide-react";

const UserSidebar = () => {
  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen">

      <div className="p-6 border-b border-slate-700">
        <h2 className="text-2xl font-bold">
          User Panel
        </h2>
      </div>

      <nav className="mt-6">

        <a
          href="/user"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </a>

        <a
          href="/user/favorites"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <Heart size={20} />
          Saved Properties
        </a>

        <a
          href="/user/inquiries"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <MessageSquare size={20} />
          My Inquiries
        </a>

        <a
          href="/user/profile"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <User size={20} />
          Profile
        </a>

        <a
          href="/user/settings"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <Settings size={20} />
          Settings
        </a>

        <a
          href="/logout"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <LogOut size={20} />
          Logout
        </a>

      </nav>

    </div>
  );
};

export default UserSidebar;