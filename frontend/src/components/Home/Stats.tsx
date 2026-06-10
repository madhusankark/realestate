const Stats = () => {
  const stats = [
    { title: "Properties", value: "5000+" },
    { title: "Agents", value: "120+" },
    { title: "Users", value: "10000+" },
    { title: "Cities", value: "50+" },
  ];

  return (
    <section className="max-w-7xl mx-auto py-16">
      <div className="grid md:grid-cols-4 gap-6">

        {stats.map((item) => (
          <div
            key={item.title}
            className="bg-white p-6 rounded-xl shadow"
          >
            <h2 className="text-3xl font-bold text-blue-600">
              {item.value}
            </h2>

            <p>{item.title}</p>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Stats;