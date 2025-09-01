import React from "react";
import FeatureTag from "./FeaturedTag";


const features = [
  "Private by design",
  "Defense-grade security",
  "Full audit trail & access logs",
  "Role-based permissions",
  "SSO + MFA (Google & Microsoft)",
  "SOC Ready, Data retention & export controls",
];

const FeaturedTagRender = () => {
  return (
    <section className="w-full py-16 px-2 md:px-10 text-white text-center rounded-2xl shadow-lg">
      {/* Heading */}
      <h2 className="text-3xl md:text-5xl font-bold mb-4">
        Confidential. Compliant. In Your Control.
      </h2>
      <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto">
        Sque replaces risky tools and manual chaos with a secure legal platform
        built for privilege, client trust, and auditability.
      </p>

      {/* Features */}
      <div className="flex flex-col gap-4 max-w-2xl mx-auto">
        {features.map((feature, index) => (
          <FeatureTag key={index} text={feature} />
        ))}
      </div>
    </section>
  );
};

export default FeaturedTagRender;
