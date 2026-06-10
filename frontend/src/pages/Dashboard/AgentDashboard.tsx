import AgentSidebar from "../../components/dashboard/AgendSidebar";
import DashboardCard from "../../components/dashboard/DashboardCard";

const AgentDashboard = () => {
  return (
    <div className="flex bg-gray-100 min-h-screen">

      <AgentSidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Welcome Agent 👋
        </h1>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-10">

          <DashboardCard
            title="Total Properties"
            value="25"
          />

          <DashboardCard
            title="Active Listings"
            value="18"
          />

          <DashboardCard
            title="Leads"
            value="47"
          />

          <DashboardCard
            title="Sold Properties"
            value="12"
          />

        </div>

        {/* Recent Properties */}
        <div className="bg-white rounded-xl shadow-md p-6">

          <h2 className="text-2xl font-semibold mb-4">
            Recent Properties
          </h2>

          <table className="w-full">

            <thead>
              <tr className="border-b">
                <th className="text-left py-3">
                  Property
                </th>

                <th className="text-left py-3">
                  Location
                </th>

                <th className="text-left py-3">
                  Price
                </th>

                <th className="text-left py-3">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>

              <tr className="border-b">
                <td className="py-4">
                  Luxury Villa
                </td>

                <td>Hyderabad</td>

                <td>₹1.2 Cr</td>

                <td>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    Active
                  </span>
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-4">
                  Modern Apartment
                </td>

                <td>Bangalore</td>

                <td>₹85 Lakh</td>

                <td>
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                    Pending
                  </span>
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default AgentDashboard;