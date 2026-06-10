import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Home Buyer",
    review:
      "EstateHub helped me find my dream villa in Hyderabad. The process was smooth and transparent.",
  },
  {
    id: 2,
    name: "Priya Reddy",
    role: "Property Investor",
    review:
      "Excellent platform for property investments. I found multiple opportunities within my budget.",
  },
  {
    id: 3,
    name: "Arjun Kumar",
    role: "Seller",
    review:
      "Selling my property was quick and hassle-free. The agent support was outstanding.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-3">
          What Our Clients Say
        </h2>

        <p className="text-center text-gray-500 mb-12">
          Trusted by thousands of buyers, sellers, and investors.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    fill="currentColor"
                    className="text-yellow-500"
                  />
                ))}
              </div>

              {/* Review */}
              <p className="text-gray-600 italic">
                "{testimonial.review}"
              </p>

              {/* User Info */}
              <div className="mt-6">
                <h4 className="font-bold text-lg">
                  {testimonial.name}
                </h4>

                <p className="text-gray-500 text-sm">
                  {testimonial.role}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;