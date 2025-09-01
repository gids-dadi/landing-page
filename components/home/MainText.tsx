import React from 'react'

interface MainTextProps {
  text: string;
}

const MainText = ({ text }: MainTextProps) => {
  return (
    <p className="lg:w-[45%] font-poppins-regular text-lg sm:text-xl">
      {text}
    </p>
  );
}

export default MainText