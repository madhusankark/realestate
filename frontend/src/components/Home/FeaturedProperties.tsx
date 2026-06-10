const properties = [
  {
    id: 1,
    title: "Luxury Villa",
    location: "Hyderabad",
    price: "₹1.2 Cr",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
  },
  {
    id: 2,
    title: "Modern Apartment",
    location: "Bangalore",
    price: "₹85 Lakhs",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
  },
  {
    id: 3,
    title: "Premium House",
    location: "Mumbai",
    price: "₹2.5 Cr",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
  },
];

const FeaturedProperties = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-3">
          Featured Properties
        </h2>

        <p className="text-center text-gray-500 mb-12">
          Discover the best properties available for sale and rent
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <img
                src={property.image}
                alt={property.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-5">

                <h3 className="font-bold text-2xl">
                  {property.title}
                </h3>

                <p className="text-gray-500 mt-2">
                  📍 {property.location}
                </p>

                <p className="text-blue-600 text-xl font-bold mt-3">
                  {property.price}
                </p>

                <button className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
                  View Details
                </button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default FeaturedProperties;