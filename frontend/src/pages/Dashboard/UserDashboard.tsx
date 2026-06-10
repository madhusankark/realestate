import UserSidebar from "../../components/dashboard/UserSidebar";
import DashboardCard from "../../components/dashboard/DashboardCard";

const UserDashboard = () => {
  return (
    <div className="flex bg-gray-100 min-h-screen">

      <UserSidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Welcome Back 👋
        </h1>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <DashboardCard
            title="Saved Properties"
            value="12"
          />

          <DashboardCard
            title="Inquiries"
            value="8"
          />

          <DashboardCard
            title="Scheduled Visits"
            value="3"
          />

        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md p-6">

          <h2 className="text-2xl font-semibold mb-4">
            Recent Activity
          </h2>

          <div className="space-y-4">

            <div className="border-b pb-3">
              Viewed Luxury Villa in Hyderabad
            </div>

            <div className="border-b pb-3">
              Sent inquiry for Modern Apartment
            </div>

            <div>
              Saved Premium House to favorites
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default UserDashboard;