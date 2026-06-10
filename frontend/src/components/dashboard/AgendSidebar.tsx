import {
  LayoutDashboard,
  Building2,
  Users,
  PlusCircle,
  LogOut,
} from "lucide-react";

const AgentSidebar = () => {
  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen">

      <div className="p-6 border-b border-slate-700">
        <h2 className="text-2xl font-bold">
          Agent Panel
        </h2>
      </div>

      <nav className="mt-6">

        <a
          href="/agent"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <LayoutDashboard size={20} />
          Dashboard
        </a>

        <a
          href="/agent/properties"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <Building2 size={20} />
          My Properties
        </a>

        <a
          href="/agent/add-property"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <PlusCircle size={20} />
          Add Property
        </a>

        <a
          href="/agent/leads"
          className="flex items-center gap-3 px-6 py-4 hover:bg-slate-800"
        >
          <Users size={20} />
          Leads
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

export default AgentSidebar;