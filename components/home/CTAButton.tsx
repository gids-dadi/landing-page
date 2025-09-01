import React from 'react'

interface CTAButtonsProps {
  primaryLabel: string;
  secondaryLabel: string;
}

export function CTAButtons({ primaryLabel, secondaryLabel }: CTAButtonsProps) {
  return (
    <div className="mt-10 flex flex-col sm:flex-row sm:gap-4 gap-5 w-full sm:justify-start items-center sm:items-start">
      <button className="bg-blue-500 text-white px-6 py-3 rounded-md font-poppins-medium hover:bg-blue-700 transition w-full sm:w-auto">
        {primaryLabel}
      </button>
      <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md font-poppins-medium hover:bg-gray-100 transition w-full sm:w-auto">
        {secondaryLabel}
      </button>
    </div>
  );
}


