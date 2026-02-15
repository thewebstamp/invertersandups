"use client";

import { useRef } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Products from "@/components/Products";
import WhyChooseUs from "@/components/WhyChooseUs";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Background from "@/components/Background";

export default function Home() {
  const containerRef = useRef(null);

  return (
    <main ref={containerRef} className="relative min-h-screen">
      <Background />
      <Navbar />
      <Hero />
      <Problem />
      <Products />
      <WhyChooseUs />
      <FinalCTA />
      <Footer />
    </main>
  );
}