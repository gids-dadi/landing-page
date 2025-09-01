"use client";
import React from "react";

const ScreenRecording = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 min-h-screen py-12 px-6">
      {/* Header */}
      <div className="text-center max-w-4xl mb-6">
        <h2 className="text-xl md:text-2xl font-semibold text-gray-800 mb-4">
          <span className="text-blue-600">Find Work</span> →{" "}
          <span className="text-blue-600">Approve</span> →{" "}
          <span className="text-blue-600">Invoice</span> →{" "}
          <span className="text-blue-600">Paid</span>
        </h2>
        <p className="text-gray-600 text-lg leading-relaxed">
          <span className="font-semibold text-gray-800">Sque</span> is the Legal
          Revenue & Operating System — it captures work automatically, gives you
          downloadable proof, and runs billing as your system of record.
        </p>
      </div>

      {/* Video */}
      <div className="rounded-2xl border-8 border-gray-600 overflow-hidden shadow-lg w-full max-w-5xl">
        <video
          src="/screen-recording.mov"
          controls
          autoPlay
          loop  
          muted
          className="w-full h-auto"
        />
      </div>
    </div>
  );
};

export default ScreenRecording;
