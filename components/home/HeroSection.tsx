import React from "react";

interface HeroSectionProps {
  pageTitle: string;
  subtitle?: string;
}

const HeroSection = ({ pageTitle, subtitle }: HeroSectionProps) => {
  return (
    <div className="">
      <h1 className="font-poppins-bold font-bold text-white text-4xl  lg:text-6xl tracking-tight leading-tight">
        {pageTitle}
      </h1>
      {subtitle && (
        <p className="font-poppins-regular text-lg sm:text-xl text-gray-200 max-w-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default HeroSection;
