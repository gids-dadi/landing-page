import React from 'react';

const Footer = () => {
  const footerData = {
    "Products & pricing": [
      "Pricing",
      "Atlas",
      "Billing",
      "Capital",
      "Checkout",
      "Climate",
      "Connect",
      "Data Pipeline",
      "Elements",
      "Financial Connections",
      "Identity",
      "Invoicing",
      "Issuing",
      "Link",
      "Payments",
      "Payment Links",
      "Payouts",
      "Radar",
      "Revenue Recognition",
      "Sigma",
      "Tax",
      "Terminal",
      "Treasury",
      "Verified"
    ],
    "Solutions": [
      "Startups",
      "Enterprises",
      "SaaS",
      "Platforms",
      "Ecommerce",
      "Marketplaces",
      "Crypto",
      "Creator economy",
      "AI companies",
      "Embedded finance",
      "Global businesses",
      "Finance automation",
      "Insurance",
      "Media and Entertainment",
      "Nonprofits",
      "Retail"
    ],
    "Resources": [
      "Guides",
      "Customer stories",
      "Blog",
      "Annual conference",
      "Privacy & terms",
      "Prohibited & restricted businesses",
      "Licenses",
      "Sitemap",
      "Cookie settings",
      "Your privacy choices",
      "More resources"
    ],
    "Company": [
      "Jobs",
      "Newsroom",
      "Stripe Press",
      "Contact sales"
    ],
    "Support": [
      "Get support",
      "Managed support plans",
      "CA residents: +1 888 926 2289"
    ],
    "Integrations & custom solutions": [
      "Stripe App Marketplace",
      "Partner ecosystem",
      "Professional services"
    ],
    "Developers": [
      "Documentation",
      "API reference",
      "API status",
      "API changelog",
      "Stripe Apps"
    ]
  };

  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Country Selector */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">stripe</h3>
              <div className="flex items-center text-gray-600">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L13.09 8.26L19 7.27L14.18 12.73L20 16.27L13.09 15.74L12 22L10.91 15.74L4 16.27L8.82 12.73L3 7.27L10.91 8.26L12 2Z"/>
                </svg>
                <span className="text-sm">United States (English)</span>
              </div>
            </div>
          </div>

          {/* Products & Pricing */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Products & pricing</h4>
            <ul className="space-y-2">
              {footerData["Products & pricing"].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Solutions</h4>
            <ul className="space-y-2">
              {footerData["Solutions"].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources and other sections */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Resources</h4>
            <ul className="space-y-2 mb-6">
              {footerData["Resources"].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2 mb-6">
              {footerData["Company"].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold text-gray-900 mb-4">Support</h4>
            <ul className="space-y-2 mb-6">
              {footerData["Support"].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Additional sections for larger screens */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Integrations & custom solutions */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Integrations & custom solutions</h4>
            <ul className="space-y-2">
              {footerData["Integrations & custom solutions"].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Developers */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Developers</h4>
            <ul className="space-y-2">
              {footerData["Developers"].map((item, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-600 hover:text-gray-900 text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom section */}
        <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center">
          <div className="text-xs text-gray-500 mb-4 md:mb-0">
            <a href="https://stripe.com/legal/restricted-businesses" className="hover:text-gray-700 transition-colors">
              https://stripe.com/legal/restricted-businesses
            </a>
          </div>
          <div className="flex items-center">
            <a href="#" className="text-gray-600 hover:text-gray-900 text-sm transition-colors flex items-center">
              Sign in
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;