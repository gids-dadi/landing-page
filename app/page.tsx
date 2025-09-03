"use client";
import dynamic from "next/dynamic";
import images from "@/constant/images";
import Image from "next/image";
import { motion } from "framer-motion";

const BillingFeatureCard = dynamic(() => import("@/components/home/Billing"), { ssr: false });
const CTAButtons = dynamic(() => import("@/components/home/CTAButton"), { ssr: false });
const Footer = dynamic(() => import("@/components/home/Footer"), { ssr: false });
const GlobalScaleSection = dynamic(() => import("@/components/home/Globe"), { ssr: false });
const HeroSection = dynamic(() => import("@/components/home/HeroSection"), { ssr: false });
const MainText = dynamic(() => import("@/components/home/MainText"), { ssr: false });
const HeroCard = dynamic(() => import("@/components/home/ModularSolutions"), { ssr: false });
const Partners = dynamic(() => import("@/components/home/Partners"), { ssr: false });
const PaymentsFeatureCard = dynamic(() => import("@/components/home/Payments"), { ssr: false });
const ScreenRecording = dynamic(() => import("@/components/home/ScreenRecording"), { ssr: false });
const SupportScrollCollections = dynamic(() => import("@/components/home/SupportScroll"), { ssr: false });

export default function Home() {
  return (
    <div className="w-full relative h-full flex flex-col gap-20 px-4 sm:px-6 md:px-12 lg:px-20 bg-gradient-to-b from-black via-gray-900 to-gray-800">
      {/* Hero Section */}
      <section className="relative w-full text-white pt-20 pb-24">
        <div className="container max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left: Hero Text */}
            <motion.div
              className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-6"
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <HeroSection
                pageTitle="We Don’t Just Build Products — We Craft Experiences"
                subtitle="Sque is the Legal Revenue & Operating System — capturing work automatically, running billing seamlessly, and setting new industry standards."
              />

              <MainText text="First invoice in 48 hours • Audit-ready proof in 14 days • Zero rejected e-bills" />

              <CTAButtons
                primaryLabel="Calculate My Revenue Recovery"
                secondaryLabel="Start Free Trial"
              />
            </motion.div>

            {/* Right: Hero Image */}
            <motion.div
              className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            >
              <Image
                src={images.HeroPage}
                alt="Hero Illustration"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other Sections */}
      <Partners />
      <HeroCard />
      <PaymentsFeatureCard />
      <BillingFeatureCard />
      <GlobalScaleSection />
      <SupportScrollCollections />
      <ScreenRecording />
      <Footer />
    </div>
  );
}
