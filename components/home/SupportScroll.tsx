"use client"
import AIEcosystemCard from "./SupportCard";

const SupportScrollCollections = () => {
  const cardData = [
    {
      title: "AI",
      description: "Stripe supports businesses across the AI ecosystem—from usage-based billing for AI assistants like Perplexity to premium subscriptions for infrastructure providers like OpenAI.",
      learnMoreText: "Learn more",
      partners: ["OpenAI", "CURSOR", "ANTHROPIC"],
      hasColorHeader: true
    },
    {
      title: "SaaS",
      description: "Quickly launch and grow recurring revenue with a unified platform for payments, subscriptions, invoicing, tax, accounting, and more.",
      learnMoreText: "Learn more",
      partners: ["slack", "twilio", "Linear"],
      hasColorHeader: true
    },
    {
      title: "Marketplace",
      description: "Get everything you need to onboard service providers, manage multiparty payments, and send payouts, all in one place.",
      learnMoreText: "Learn more",
      partners: ["BLOOMNATION", "instacart", "deliveroo"],
      hasColorHeader: true
    },
    {
      title: "Banking-as-a-service",
      description: "Embed financial services, including accounts, cards, and lending, to create tailored in-product experiences for your customers.",
      learnMoreText: "Learn more",
      partners: ["Karat", "shopify", "PERSONA"],
      hasColorHeader: true
    },
    {
      title: "Ecommerce",
      description: "Access an optimized suite of tools to accept payments online and in person from customers around the world.",
      learnMoreText: "Learn more",
      partners: ["Glossier", "dermalogica", "INDOCHINO"],
      hasColorHeader: true
    },
    {
      title: "Crypto",
      description: "Embed crypto purchases directly into your checkout flow—with fraud prevention and authorization optimization built in.",
      learnMoreText: "Learn more",
      partners: ["Blockchain.com", "Braintrust", "Magic"],
      hasColorHeader: true
    },
    {
      title: "Creator economy",
      description: "Quickly onboard and pay out creators globally with prebuilt UIs, or build your own custom solution.",
      learnMoreText: "Learn more",
      partners: ["X", "Spotify", "substack"],
      hasColorHeader: true
    }
  ];

  return (
    <div className="w-full py-12 bg-gray-50">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-6 mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Support for any business type

        </h1>
        <p className="text-gray-600 text-lg">
          From global AI companies to category-defining marketplaces, successful businesses across industries grow and scale with Stripe.
        </p>
      </div>

      {/* Horizontal Scrollable Container */}
      <div className="w-full overflow-x-auto scrollbar-hide">
        <div className="flex space-x-6 px-6 pb-4">
          {cardData.map((card, index) => (
            <AIEcosystemCard
              key={index}
              title={card.title}
              description={card.description}
              learnMoreText={card.learnMoreText}
              partners={card.partners}
              hasColorHeader={card.hasColorHeader}
            />
          ))}
          {/* Add some padding at the end */}
          <div className="w-6 flex-shrink-0"></div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="max-w-7xl mx-auto px-6 mt-4">
        <p className="text-sm text-gray-500 text-center">
          ← Scroll horizontally to see more solutions →
        </p>
      </div>

      {/* Custom CSS for hiding scrollbar while maintaining functionality */}
      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;  /* Internet Explorer 10+ */
          scrollbar-width: none;  /* Firefox */
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;  /* Safari and Chrome */
        }
      `}</style>
    </div>
  );
};

export default SupportScrollCollections;