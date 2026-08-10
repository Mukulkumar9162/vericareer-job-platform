import React from "react";
import Hero from "../../components/Hero/Hero";
import Statistics from "../../components/Statistics/Statistics";
import FeaturedJobs from "../../components/FeaturedJobs/FeaturedJobs";
import TopCompanies from "../../components/TopCompanies/TopCompanies";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import Testimonials from "../../components/Testimonials/Testimonials";
import CTA from "../../components/CTA/CTA";
import "./Home.css";
export default function Home() {
  return (
    <>
      <Hero />
      <Statistics />
      <FeaturedJobs />
      <TopCompanies />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
    </>
  );
}
