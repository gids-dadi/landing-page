"use client";
import dynamic from 'next/dynamic';
import images from "@/constant/images";
import Image from "next/image";
import { motion } from "framer-motion";
const BillingFeatureCard = dynamic(() => import('@/components/home/Billing'), { ssr: true });
const CTAButtons = dynamic(() => import('@/components/home/CTAButton'), { ssr: true });
const Footer = dynamic(() => import('@/components/home/Footer'), { ssr: true });
const GlobalScaleSection = dynamic(() => import('@/components/home/Globe'), { ssr: true });
const HeroSection = dynamic(() => import('@/components/home/HeroSection'), { ssr: true });
const MainText = dynamic(() => import('@/components/home/MainText'), { ssr: true });
const HeroCard = dynamic(() => import('@/components/home/ModularSolutions'), { ssr: true });
const Partners = dynamic(() => import('@/components/home/Partners'), { ssr: true });
const PaymentsFeatureCard = dynamic(() => import('@/components/home/Payments'), { ssr: true });
const ScreenRecording = dynamic(() => import('@/components/home/ScreenRecording'), { ssr: true });
const SupportScrollCollections = dynamic(() => import('@/components/home/SupportScroll'), { ssr: true }); 

export default function Home() {
  return (
    <div className="w-full relative h-full flex flex-col gap-10 2xl:gap-y-80 rounded-lg px-4 sm:px-6 md:px-12 lg:px-20">
     {/* <section className="relative w-full bg-gradient-to-b from-black via-gray-900 to-gray-800 text-white py-16 sm:py-20 md:py-24"> */}
      <div className="max-w-full mx-auto ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: Text Content */}
          <motion.div
            className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <HeroSection
              pageTitle="We don’t just build products—we craft experiences that inspire, connect, and grow with your vision."
              subtitle="Sque is the Legal Revenue & Operating System — it captures work automatically and runs billing as your system of record."
            />

            <MainText text="First invoice in 48 hours • Audit-ready proof in 14 days • 0 rejected e-bills" />

            <CTAButtons
              primaryLabel="Calculate My Revenue Recovery"
              secondaryLabel="Start Free Trial"
            />
          </motion.div>

          {/* Right: Image */}
          <motion.div
            className="relative min-w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] rounded-3xl overflow-hidden shadow-xl"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          >
            <Image
              src={images.HeroPage}
              alt="Hero Image"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </div>

        <Partners/>
        <HeroCard/>
        <PaymentsFeatureCard/>
        <BillingFeatureCard/>
        <GlobalScaleSection/>
        <SupportScrollCollections/>
         <ScreenRecording/>
        <Footer/>
    </div>
  );
}