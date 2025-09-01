import React from "react";

interface FeatureTagProps {
  text: string;
}

const FeatureTag: React.FC<FeatureTagProps> = ({ text }) => {
  return (
    <div className="bg-white/80 text-gray-800 w-full  rounded-full py-3 px-4 text-center font-medium shadow-sm hover:shadow-md transition">
      {text}
    </div>
  );
};

export default FeatureTag;
