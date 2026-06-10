import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-4 max-w-6xl mx-auto">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        {/* Location */}
        <input
          type="text"
          placeholder="Enter Location"
          className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500"
        />

        {/* Property Type */}
        <select className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500">
          <option>Property Type</option>
          <option>Apartment</option>
          <option>Villa</option>
          <option>Commercial</option>
          <option>Plot</option>
        </select>

        {/* Budget */}
        <select className="border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500">
          <option>Budget</option>
          <option>₹10L - ₹50L</option>
          <option>₹50L - ₹1Cr</option>
          <option>₹1Cr - ₹5Cr</option>
          <option>₹5Cr+</option>
        </select>

        {/* Search Button */}
        <button
          className="bg-blue-600 text-white rounded-lg px-6 py-3 flex items-center justify-center gap-2 hover:bg-blue-700 transition"
        >
          <Search size={20} />
          Search
        </button>

      </div>

    </div>
  );
};

export default SearchBar;