"use client";

import { useRef } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import ApplicationForm from "@/components/ApplicationForm";
import WhyCollecting from "@/components/WhyCollecting";
import Footer from "@/components/Footer";

export default function Home() {
  const formRef = useRef<HTMLElement>(null);

  function scrollToForm() {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main>
      <Header onApplyClick={scrollToForm} />
      <Hero onApplyClick={scrollToForm} />
      <Features />
      <ApplicationForm ref={formRef} />
      <WhyCollecting />
      <Footer />
    </main>
  );
}
