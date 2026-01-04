import React from "react";

const globalLocations = [
  {
    city: "London",
    country: "United Kingdom",
    status: "Active",
    description: "Prime urban developments in the heart of Europe's financial capital",
    image: "https://images.unsplash.com/photo-1701344093136-b1cf5afe3510?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxMb25kb24lMjBhcGFydG1lbnRzJTIwY2l0eXNjYXBlfGVufDF8fHx8MTc1NjY0NjQ2NHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    city: "Dubai",
    country: "United Arab Emirates",
    status: "Active",
    description: "Luxury residential units in the world's most dynamic city",
    image: "https://images.unsplash.com/photo-1701344093136-b1cf5afe3510?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxMb25kb24lMjBhcGFydG1lbnRzJTIwY2l0eXNjYXBlfGVufDF8fHx8MTc1NjY0NjQ2NHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    city: "Abu Dhabi",
    country: "United Arab Emirates",
    status: "Expanding",
    description: "Strategic investments in the UAE's cultural and business hub",
    image: "https://images.unsplash.com/photo-1701344093136-b1cf5afe3510?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxMb25kb24lMjBhcGFydG1lbnRzJTIwY2l0eXNjYXBlfGVufDF8fHx8MTc1NjY0NjQ2NHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    city: "Bali",
    country: "Indonesia",
    status: "Planned",
    description: "Tropical investment opportunities in Southeast Asia's premier destination",
    image: "https://images.unsplash.com/photo-1708580886154-8c2beb900f97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxCYWxpJTIwSW5kb25lc2lhJTIwbW9kZXJuJTIwdmlsbGElMjByZXNpZGVudGlhbHxlbnwxfHx8fDE3NTY2NDY0NzN8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const StatusBadge = ({ status }) => {
  let bgColor = "bg-gray-200 text-gray-800";
  if (status === "Active") bgColor = "bg-green-100 text-green-700";
  if (status === "Expanding") bgColor = "bg-yellow-100 text-yellow-700";
  if (status === "Planned") bgColor = "bg-red-100 text-red-700";

  return (
    <span className={`absolute top-2 right-2 px-2 py-1 rounded text-xs font-semibold ${bgColor}`}>
      {status}
    </span>
  );
};

const GlobalExpansion = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-10">
        <button className="text-sm border  text-green-700 px-3 py-1 rounded-full">Global Expansion</button>
        <h2 className="text-3xl font-bold mt-3">Growing Global Presence</h2>
        <p className="text-gray-600 mt-2">
          Strategically positioned across key international markets, building a diverse portfolio that spans continents and cultures.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {globalLocations.map((loc) => (
          <div key={loc.city} className="relative border rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
            <img src={loc.image} alt={loc.city} className="w-full h-48 object-cover" />
            <StatusBadge status={loc.status} />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{loc.city}</h3>
              <p className="text-sm text-gray-500">{loc.country}</p>
              <p className="text-gray-600 mt-2 text-sm">{loc.description}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="text-center text-gray-500 mt-8 text-sm">
        Expanding across 4+ international markets
      </p>
    </div>
  );
};

export default GlobalExpansion;
