import BillingFeatureCard from "@/components/home/Billing";
import { CTAButtons } from "@/components/home/CTAButton";
import Footer from "@/components/home/Footer";
import GlobalScaleSection from "@/components/home/Globe";
import HeroSection from "@/components/home/HeroSection";
import MainText from "@/components/home/MainText";
import HeroCard from "@/components/home/ModularSolutions";
import Partners from "@/components/home/Partners";
import PaymentsFeatureCard from "@/components/home/Payments";
import ScreenRecording from "@/components/home/ScreenRecording";
import SupportScrollCollections from "@/components/home/SupportScroll";
import images from "@/constant/images";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-full relative h-full flex flex-col gap-10 2xl:gap-y-80 rounded-lg px-4 sm:px-6 md:px-12 lg:px-20">
      <div className="min-h-full flex flex-col lg:flex-row items-center lg:items-start gap-10 animate-in fade-in duration-1000">
        <div className="flex-1 flex flex-col items-center text-center lg:items-start lg:text-left z-10">
          <HeroSection pageTitle="Stop Losing Billable Time You've Already Earned" />

          <div className="w-full flex flex-col gap-6 text-white mt-5">
            <MainText text="Sque is the Legal Revenue & Operating System — it captures work automatically and runs billing as your system of record." />
            <MainText text="First invoice in 48 hours • Audit-ready proof in 14 days • 0 rejected e-bills" />
          </div>

          <CTAButtons
            primaryLabel="Calculate My Revenue Recovery"
            secondaryLabel="Start Free Trial"
          />
        </div>

        {/* Image Section */}
        <div className="relative  w-full  lg:w-1/2 lg:right-0 lg:top-0 lg:bottom-0 animate-in fade-in duration-1000">
          <Image
            src={images.HeroPage}
            alt="Hero Image"
            className="object-contain  rounded-2xl shadow "
          />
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

{/* <GradientVideo>
  <div className="flex flex-col items-start justify-center w-full mt-20 ">
    <h2 className="text-4xl text-left  max-w-lg font-popins-bold font-bold">Estimate your savings in 10 seconds </h2>
    <p className="max-w-lg">
      Sque is the Legal Revenue & Compliance OS. Turn it off and invoices stop, audit trails break, and revenue leaks return.
    </p>
    <CTAButtons
      primaryLabel="Start Free Trial"
      secondaryLabel="Calculate My Revenue Recovery"
    />
  </div>
</GradientVideo>

<div className="w-full flex gap-8 flex-col lg:flex-row">
  <Confidential/>
  <Ask/>
</div>
<div className="w-full">
  <ScreenRecording/>
</div>

<div className="w-full">
  <SqueLegalPlatform/>
</div>

<GradientVideo>
  <SqueTabs/>
</GradientVideo> */}