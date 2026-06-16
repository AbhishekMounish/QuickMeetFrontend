import React from "react";
import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Features from "../components/features";
import Preview from "../components/preview";
import Footer from "../components/footer";
import Showcase from "../components/showcase";
import CTA from "../components/ctc";

export default function LandingPage() {
  return (
    <>
     <div className="min-h-screen bg-[#09090B]">
      <Navbar />
      <Hero />
       <Showcase />
       <Features/>
        <Preview />
        <CTA/>
      <Footer />
      </div>
     
    </>
  );
}