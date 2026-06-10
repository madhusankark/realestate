interface Props {
  title: string;
  value: string;
}

const StatsCard = ({ title, value }: Props) => {
  return (
    <div className="bg-white shadow rounded-xl p-6">

      <h3 className="text-gray-500">
        {title}
      </h3>

      <h2 className="text-3xl font-bold mt-2">
        {value}
      </h2>

    </div>
  );
};

export default StatsCard;