import {
  Building2,
  Home,
  Landmark,
  Warehouse,
  Map,
  Hotel,
} from "lucide-react";

const categories = [
  {
    title: "Apartments",
    icon: Building2,
    count: "250+ Properties",
  },
  {
    title: "Villas",
    icon: Home,
    count: "120+ Properties",
  },
  {
    title: "Commercial",
    icon: Warehouse,
    count: "80+ Properties",
  },
  {
    title: "Plots",
    icon: Map,
    count: "300+ Properties",
  },
  {
    title: "Luxury Homes",
    icon: Hotel,
    count: "60+ Properties",
  },
  {
    title: "Investment",
    icon: Landmark,
    count: "150+ Properties",
  },
];

const Categories = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-4">
          Browse By Category
        </h2>

        <p className="text-center text-gray-500 mb-12">
          Explore properties based on your interests
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-6">

          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.title}
                className="bg-white p-6 rounded-xl shadow hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >
                <Icon
                  size={40}
                  className="mx-auto text-blue-600"
                />

                <h3 className="font-semibold text-center mt-4">
                  {category.title}
                </h3>

                <p className="text-sm text-gray-500 text-center mt-2">
                  {category.count}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Categories;