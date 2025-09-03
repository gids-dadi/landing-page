import React from 'react';
// import { TiArrowRight } from "react-icons/ti";

const PaymentsFeatureCard = () => {
  return (
    <section className="py-16 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl p-8 md:p-12 lg:p-16 shadow-sm border border-gray-100">
          {/* Icon and Label */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M2 12C2 6.48 6.48 2 12 2s10 4.48 10 10-4.48 10-10 10S2 17.52 2 12z" stroke="currentColor" strokeWidth="2"/>
                <path d="M8 12l2 2 4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-gray-900 font-semibold text-xl">
              Payments
            </span>
          </div>

          {/* Main headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Accept and optimize payments, globally
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
            Increase authorization rates, offer local payment methods to boost conversion, and 
            reduce fraud using AI.
          </p>

          {/* CTA Button */}
          <div className="mb-12">
            <button className="bg-purple-600 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-purple-700 transition-colors duration-200 flex items-center gap-2 group">
              Start with Payments
              {/* <TiArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" /> */}
                  <span className='text-xl font-bold'>&rarr;</span>
            </button>
          </div>

          {/* See Also Section */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              See also
            </h3>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-semibold text-lg">Tax</span>
                <span className="text-gray-600 text-lg">
                  for automating tax registration, collection, and filing
                </span>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-semibold text-lg">Radar</span>
                <span className="text-gray-600 text-lg">
                  for AI-powered fraud protection
                </span>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-semibold text-lg">Terminal</span>
                <span className="text-gray-600 text-lg">
                  for custom in-person payments
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentsFeatureCard;