interface DashboardCardProps {
  title: string;
  value: string;
}

const DashboardCard = ({
  title,
  value,
}: DashboardCardProps) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-gray-500">
        {title}
      </h3>

      <h2 className="text-3xl font-bold mt-2">
        {value}
      </h2>
    </div>
  );
};

export default DashboardCard;