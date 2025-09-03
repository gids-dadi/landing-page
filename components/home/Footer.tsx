import React from "react";
import Link from "next/link";

const footerData: Record<string, string[]> = {
  "Products & pricing": [
    "Pricing", "Atlas", "Billing", "Capital", "Checkout", "Climate", "Connect",
    "Data Pipeline", "Elements", "Financial Connections", "Identity", "Invoicing",
    "Issuing", "Link", "Payments", "Payment Links", "Payouts", "Radar",
    "Revenue Recognition", "Sigma", "Tax", "Terminal", "Treasury", "Verified"
  ],
  "Solutions": [
    "Startups", "Enterprises", "SaaS", "Platforms", "Ecommerce", "Marketplaces",
    "Crypto", "Creator economy", "AI companies", "Embedded finance",
    "Global businesses", "Finance automation", "Insurance", "Media and Entertainment",
    "Nonprofits", "Retail"
  ],
  "Resources": [
    "Guides", "Customer stories", "Blog", "Annual conference", "Privacy & terms",
    "Prohibited & restricted businesses", "Licenses", "Sitemap", "Cookie settings",
    "Your privacy choices", "More resources"
  ],
  "Company": ["Jobs", "Newsroom", "Stripe Press", "Contact sales"],
  "Support": ["Get support", "Managed support plans", "CA residents: +1 888 926 2289"],
  "Integrations & custom solutions": [
    "Stripe App Marketplace", "Partner ecosystem", "Professional services"
  ],
  "Developers": [
    "Documentation", "API reference", "API status", "API changelog", "Stripe Apps"
  ]
};

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 text-gray-700">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-12">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8">
          {Object.entries(footerData).map(([section, links], idx) => (
            <div key={idx}>
              <h4 className="font-semibold text-gray-900 text-sm uppercase mb-4 tracking-wide">
                {section}
              </h4>
              <ul className="space-y-2">
                {links.map((link, i) => (
                  <li key={i}>
                    <Link
                      href="#"
                      className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="my-8 border-t border-gray-200"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Stripe. All rights reserved.
          </p>
          <Link
            href="#"
            className="text-sm text-gray-700 hover:text-gray-900 flex items-center"
          >
            Sign in
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
