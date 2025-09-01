import React from "react";

interface InfoCardProps {
  title: string;
  items?: string[];
  stats?: { label: string; value: string }[];
}

const InfoCard: React.FC<InfoCardProps> = ({ title, items, stats }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 w-full hover:shadow-lg transition-shadow">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">{title}</h3>

      {/* Render List Items */}
      {items && (
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li
              key={index}
              className="text-sm text-gray-600 bg-gray-50 p-2 rounded-lg truncate"
            >
              {item}
            </li>
          ))}
        </ul>
      )}

      {/* Render Stats */}
      {stats && (
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-lg font-bold text-gray-800">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InfoCard;
