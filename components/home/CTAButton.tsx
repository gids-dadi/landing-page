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

