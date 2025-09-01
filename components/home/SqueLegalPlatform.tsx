"use client";
import React from "react";
import InfoCard from "./InfoCard";

const SqueLegalPlatform = () => {
  return (
    <>
      <div className=" rounded-2xl text-center w- p-6 text-black">
        <h2 className="text-3xl font-bold mb-4">Mission Control</h2>
        <p className="text-lg text-center ">
          Find Work — Time captured: +10–25% typical Approve & Check — Proof coverage: on the majority of entries by Day 30 Invoice & Collect — Days-to-cash: −7 to −12.
        </p>
      </div>
      <div className="min-h-screen bg-gray-50 flex w-full flex-col items-center justify-center py-12 px-6">

        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Your Legal Mission Control
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            This is your operating system for legal revenue:{" "}
            <span className="text-gray-800 font-medium">
              Find → Approve → Invoice → Collect
            </span>{" "}
            — with proof.
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-full max-w-2xl mb-10">
          <div className="flex items-center bg-white rounded-full shadow-md overflow-hidden">
            <input
              type="text"
              placeholder="Ask Sage anything..."
              className="flex-1 px-4 py-3 outline-none text-gray-700"
            />
            <button className="bg-black text-white px-4 py-3">
              ➜
            </button>
          </div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl">
          <InfoCard
            title="Smart To-Do List"
            items={[
              "Review Johnson contract amendment",
              "Prepare discovery documents for case X",
              "Follow up with client regarding settlement",
              "Draft response to opposing counsel"
            ]}
          />
          <InfoCard
            title="Your Calendar"
            items={[
              "Client meeting - Johnson Corp",
              "Court hearing - Smith v. Jones",
              "Team strategy session",
              "Deposition prep with witness"
            ]}
          />
          <InfoCard
            title="State of the Business"
            stats={[
              { label: "Revenue", value: "$145.0k" },
              { label: "Total Hours", value: "320.0h" }
            ]}
          />
        </div>
      </div>
    </>
  );
};

export default SqueLegalPlatform;
