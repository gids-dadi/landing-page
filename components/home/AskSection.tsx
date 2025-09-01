import React from "react";
import Image from "next/image";

const AskSection = () => {
  return (
    <section className="relative w-full h-screen flex flex-col justify-between items-center text-center overflow-hidden">
      {/* Heading */}
      <div className="relative z-10 pt-20">
        <h2 className="text-white text-3xl md:text-5xl font-bold">
          Ask. It Gets Done.
        </h2>
      </div>

      {/* Middle Search Bar Text */}
      <div className="relative z-10">
        <div className=" text-white text-lg md:text-xl px-6 py-3 rounded-full shadow-md">
          Find all deadlines coming up in the next 7 days
        </div>
      </div>

      {/* Bottom Subtitle */}
      <div className="relative z-10 pb-20">
        <p className="text-white text-lg md:text-xl">
          One bar to draft, bill, and find anything.
        </p>
      </div>
    </section>
  );
};

export default AskSection;
