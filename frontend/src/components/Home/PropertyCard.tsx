import type{ Property } from "../../Types/property.types";
import { BedDouble, Bath, Square } from "lucide-react";

interface PropertyCardProps {
  property: Property;
}

const PropertyCard = ({
  property,
}: PropertyCardProps) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300">

      {/* Property Image */}
      <img
        src={property.image}
        alt={property.title}
        className="w-full h-64 object-cover"
      />

      {/* Property Details */}
      <div className="p-5">

        <h3 className="text-xl font-bold">
          {property.title}
        </h3>

        <p className="text-gray-500 mt-1">
          📍 {property.location}
        </p>

        <h4 className="text-blue-600 text-2xl font-bold mt-3">
          {property.price}
        </h4>

        {/* Features */}
        <div className="flex justify-between mt-4 text-gray-600">

          <div className="flex items-center gap-1">
            <BedDouble size={18} />
            <span>{property.bedrooms}</span>
          </div>

          <div className="flex items-center gap-1">
            <Bath size={18} />
            <span>{property.bathrooms}</span>
          </div>

          <div className="flex items-center gap-1">
            <Square size={18} />
            <span>{property.area}</span>
          </div>

        </div>

        <button className="mt-5 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
          View Details
        </button>

      </div>
    </div>
  );
};

export default PropertyCard;