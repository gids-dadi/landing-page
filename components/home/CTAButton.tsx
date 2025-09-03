// import React from 'react'

// interface CTAButtonsProps {
//   primaryLabel: string;
//   secondaryLabel: string;
// }

// function CTAButtons({ primaryLabel, secondaryLabel }: CTAButtonsProps) {
//   return (
//     <div className="mt-10 flex flex-col sm:flex-row sm:gap-4 gap-5 w-full sm:justify-start items-center sm:items-start">
//       <button className="bg-blue-500 text-white px-6 py-3 rounded-md font-poppins-medium hover:bg-blue-700 transition w-full sm:w-auto">
//         {primaryLabel}
//       </button>
//       <button className="border border-gray-300 text-gray-700 px-6 py-3 rounded-md font-poppins-medium hover:bg-gray-100 transition w-full sm:w-auto">
//         {secondaryLabel}
//       </button>
//     </div>
//   );
// }

// export default CTAButtons;

"use client";
import React from "react";
import { motion } from "framer-motion";

interface CTAButtonsProps {
  primaryLabel: string;
  secondaryLabel: string;
}

const CTAButtons = ({ primaryLabel, secondaryLabel }: CTAButtonsProps) => {
  return (
    <motion.div
      className="flex flex-col sm:flex-row gap-4 sm:gap-6 mt-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <button className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition text-white text-lg font-semibold shadow-lg whitespace-nowrap">
        {primaryLabel}
      </button>
      <button className="px-6 py-3 rounded-xl border border-gray-400 hover:border-white transition text-lg font-semibold text-white">
        {secondaryLabel}
      </button>
    </motion.div>
  );
};

export default CTAButtons;

