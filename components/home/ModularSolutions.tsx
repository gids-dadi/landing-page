import React from 'react';

const HeroCard = () => {
  return (
    <section className="py-16 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl p-8 md:p-12 lg:p-16 shadow-sm border border-gray-100">
          {/* Small purple label */}
          <div className="mb-8">
            <span className="text-purple-600 font-medium text-lg">
              Modular solutions
            </span>
          </div>

          {/* Main headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-8">
            A fully integrated suite of financial and payments products
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-3xl">
            Reduce costs, grow revenue, and run your business more efficiently on a fully 
            integrated, AI-powered platform. Use Stripe to handle all of your payments-related 
            needs, manage revenue operations, and launch (or invent) new business models.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroCard;