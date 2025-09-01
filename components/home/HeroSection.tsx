import React from 'react'

interface HeroSectionProps {
  pageTitle: string;
}

const HeroSection = ({ pageTitle }: HeroSectionProps) => {
  return (
    <h1 className="lg:w-[50%] font-poppins-bold font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-wide text-white leading-tight">
      {pageTitle}
    </h1>
  );
}

export default HeroSection