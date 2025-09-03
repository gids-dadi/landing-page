import React from "react";

interface MainTextProps {
  text: string;
}

const MainText = ({ text }: MainTextProps) => {
  return (
    <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
      {text}
    </p>
  );
};

export default MainText;
