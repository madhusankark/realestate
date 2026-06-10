import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useState } from "react";

const tabs = [
  "Buy",
  "Rent",
  "Sell",
  "Pre-approval",
  "Just Sold",
  "Home Value",
];

const Hero = () => {
  const [activeTab, setActiveTab] =
    useState("Buy");

  return (
    <section
      className="relative h-screen bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-6">

        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="text-center w-full max-w-5xl"
        >
          {/* Heading */}
          <h2 className="text-white text-5xl md:text-7xl font-bold">
            #1 Real Estate Site
          </h2>

          <h1 className="text-white text-4xl md:text-6xl font-bold mt-6">
            Find Your Dream Home
          </h1>

          {/* Tabs */}
          <div className="flex justify-center gap-8 mt-10 flex-wrap">

            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() =>
                  setActiveTab(tab)
                }
                className={`text-lg font-medium pb-2 transition ${
                  activeTab === tab
                    ? "text-white border-b-4 border-white"
                    : "text-gray-300"
                }`}
              >
                {tab}
              </button>
            ))}

          </div>

          {/* Search Box */}
          <div className="mt-8 flex justify-center">

            <div className="bg-white rounded-full shadow-2xl flex items-center w-full max-w-4xl overflow-hidden">

              <input
                type="text"
                placeholder={`Search ${activeTab} properties...`}
                className="flex-1 px-8 py-5 text-lg outline-none"
              />

              <button className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 flex items-center gap-2 rounded-full m-2">
                <Search size={20} />
                Search
              </button>

            </div>

          </div>

          {/* Sub Text */}
          <p className="text-white mt-10 text-xl">
            Buy • Sell • Rent • Invest
          </p>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;