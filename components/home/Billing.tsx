import React from 'react';
// import { TiArrowRight } from "react-icons/ti";

const BillingFeatureCard = () => {
  return (
    <section className="py-16 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl p-8 md:p-12 lg:p-16 shadow-sm border border-gray-100">
          {/* Icon and Label */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-green-500 rounded-lg flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="text-gray-900 font-semibold text-xl">
              Billing
            </span>
          </div>

          {/* Main headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6">
            Capture recurring revenue
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-8 max-w-3xl">
            Manage flat rate, usage-based, and hybrid pricing models, minimize churn, and 
            automate finance operations.
          </p>

          {/* CTA Button */}
          <div className="mb-12">
            <button className="bg-purple-600 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-purple-700 transition-colors duration-200 flex items-center gap-2 group">
              Start with Billing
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
                <span className="text-purple-600 font-semibold text-lg">Invoicing</span>
                <span className="text-gray-600 text-lg">
                  for invoice creation, collection, and tracking
                </span>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-semibold text-lg">Usage-based billing</span>
                <span className="text-gray-600 text-lg">
                  for metering, billing, and consumption insights
                </span>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="text-purple-600 font-semibold text-lg">Sigma</span>
                <span className="text-gray-600 text-lg">
                  for custom revenue reports—no SQL required
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BillingFeatureCard;