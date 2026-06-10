import AdminSidebar from "../../components/dashboard/AdminSidebar";
import StatsCard from "../../components/dashboard/StatsCard";

const AdminDashboard = () => {
  return (
    <div className="flex">

      <AdminSidebar />

      <div className="ml-64 flex-1 bg-slate-100 min-h-screen">

        <div className="bg-white shadow p-5">
          <h1 className="text-3xl font-bold">
            Admin Dashboard
          </h1>
        </div>

        <div className="p-6">

          <div className="grid md:grid-cols-4 gap-5">

            <StatsCard
              title="Properties"
              value="1250"
            />

            <StatsCard
              title="Agents"
              value="120"
            />

            <StatsCard
              title="Users"
              value="5200"
            />

            <StatsCard
              title="Pending Approvals"
              value="35"
            />

          </div>

          <div className="bg-white mt-8 p-6 rounded-xl shadow">

            <h2 className="text-2xl font-semibold mb-4">
              Recent Activities
            </h2>

            <ul className="space-y-3">

              <li>
                Agent Rajesh added a new property
              </li>

              <li>
                Property #234 approved
              </li>

              <li>
                New user registered
              </li>

            </ul>

          </div>

        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;