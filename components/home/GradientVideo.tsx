import React, { ReactNode } from "react";

interface GradientVideoProps {
  children: ReactNode;
}

const GradientVideo = ({ children }: GradientVideoProps) => {
  return (
    <div className="relative w-full min-h-[600px] p-4 rounded-2xl overflow-hidden">
      {/* Background Video */}
      <video
        src="/gradient.mov"
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40 z-10" />

      {/* Content Layer */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">
        {children}
      </div>
    </div>
  );
};

export default GradientVideo;
