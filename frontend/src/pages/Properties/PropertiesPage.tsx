import PropertyCard from "../../components/Home/PropertyCard";

const properties = [
  {
    id: 1,
    title: "Luxury Villa",
    location: "Hyderabad",
    price: "₹1.2 Cr",
    image:
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994",
    bedrooms: 4,
    bathrooms: 3,
    area: "2500 sqft",
  },
  {
    id: 2,
    title: "Modern Apartment",
    location: "Bangalore",
    price: "₹85 Lakh",
    image:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be",
    bedrooms: 3,
    bathrooms: 2,
    area: "1800 sqft",
  },
  {
    id: 3,
    title: "Premium House",
    location: "Mumbai",
    price: "₹2.5 Cr",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    bedrooms: 5,
    bathrooms: 4,
    area: "3200 sqft",
  },
];

const PropertiesPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold">
            Browse Properties
          </h1>

          <p className="mt-3 text-gray-300">
            Find your perfect property
          </p>

        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-6 py-8">

        <div className="bg-white p-5 rounded-xl shadow-md mb-8">

          <div className="grid md:grid-cols-4 gap-4">

            <input
              type="text"
              placeholder="Location"
              className="border p-3 rounded-lg"
            />

            <select className="border p-3 rounded-lg">
              <option>Property Type</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Commercial</option>
            </select>

            <select className="border p-3 rounded-lg">
              <option>Budget</option>
              <option>₹50L - ₹1Cr</option>
              <option>₹1Cr - ₹2Cr</option>
            </select>

            <button className="bg-blue-600 text-white rounded-lg">
              Search
            </button>

          </div>

        </div>

        {/* Property Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
            />
          ))}

        </div>

      </div>

    </div>
  );
};

export default PropertiesPage;