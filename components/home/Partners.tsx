import React from 'react';
import Image from 'next/image';
import icons from '@/constant/icons';

const Partners = () => {
  const partners = [
    {
      name: 'OpenAI',
      logo: (
        <Image 
          src={icons.openAIIcon} 
          alt="OpenAI" 
          width={120} 
          height={40} 
          className="object-contain"
        />
      )
    },
    {
      name: 'Amazon',
      logo: (
        <Image 
          src={icons.amazonIcon} 
          alt="Amazon" 
          width={120} 
          height={40} 
          className="object-contain"
        />
      )
    },
    {
      name: 'Google',
      logo: (
        <Image 
          src={icons.googleIcon} 
          alt="Google" 
          width={120} 
          height={40} 
          className="object-contain"
        />
      )
    },
    {
      name: 'Anthropic',
      logo: (
        <Image 
          src={icons.anthropicIcon} 
          alt="Anthropic" 
          width={120} 
          height={40} 
          className="object-contain"
        />
      )
    },
    {
      name: 'Marriott',
      logo: (
        <Image 
          src={icons.marriotIcon} 
          alt="Marriott" 
          width={120} 
          height={40} 
          className="object-contain"
        />
      )
    },
    {
      name: 'Shopify',
      logo: (
        <Image 
          src={icons.shopifyIcon} 
          alt="Shopify" 
          width={120} 
          height={40} 
          className="object-contain"
        />
      )
    },
    {
      name: 'Airbnb',
      logo: (
        <Image 
          src={icons.airbnbIcon} 
          alt="Airbnb" 
          width={120} 
          height={40} 
          className="object-contain"
        />
      )
    },
    {
      name: 'URBN',
      logo: (
        <Image 
          src={icons.urbnIcon} 
          alt="URBN" 
          width={120} 
          height={40} 
          className="object-contain"
        />
      )
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 md:px-12 lg:px-20 bg-gray-50 animate-in fade-in duration-1000">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Trusted by industry leaders
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of companies that rely on our platform to power their business
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="flex items-center justify-center h-20 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 group cursor-pointer"
            >
              <div className="w-full h-full flex items-center justify-center p-4 group-hover:scale-105 transition-transform duration-200">
                {partner.logo}
              </div>
            </div>
          ))}
        </div>

        {/* Optional CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-6">Ready to join them?</p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors duration-200">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default Partners;