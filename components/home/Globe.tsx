import React from 'react';

const GlobalScaleSection = () => {
  return (
    <section className="diagonal-clip-bg relative min-h-screen flex items-center py-20" style={{
      backgroundImage: 'url("/download.png")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed',
      zIndex: 10,

    }}>

      <div className="floating-elements">
        <div className="floating-circle"></div>
        <div className="floating-circle"></div>
        <div className="floating-circle"></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 mt-40 max-w-6xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        <div className="max-w-4xl">
          {/* Small cyan label */}
          <div className="mb-8">
            <span className="text-cyan-400 font-medium text-lg">
              Global scale
            </span>
          </div>

          {/* Main headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-8">
            The backbone for global commerce
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-white leading-relaxed max-w-3xl mb-16">
            Stripe makes moving money as easy and programmable as moving data. Our teams
            are based in offices around the world and we process hundreds of billions of
            dollars each year for ambitious businesses of all sizes.
          </p>
        </div>
        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* 500M+ Stat */}
          <div className="relative">
            <div className="border-l-4 border-cyan-400 pl-6">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                500M+
              </div>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                API requests per day, peaking at 13,000 requests a second.
              </p>
            </div>
          </div>

          {/* 99.999% Stat */}
          <div className="relative">
            <div className="border-l-4 border-cyan-400 pl-6">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                99.999%
              </div>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                historical uptime for <span className="text-cyan-400">Stripe services</span>.
              </p>
            </div>
          </div>

          {/* 90% Stat */}
          <div className="relative">
            <div className="border-l-4 border-cyan-400 pl-6">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                90%
              </div>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                of U.S. adults have bought from businesses using Stripe.
              </p>
            </div>
          </div>

          {/* 135+ Stat */}
          <div className="relative">  
            <div className="border-l-4 border-cyan-400 pl-6">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                135+
              </div>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                currencies and payment methods supported.
              </p>
            </div>
          </div>
        </div>
      </div>


    </section>
  );
};

export default GlobalScaleSection;