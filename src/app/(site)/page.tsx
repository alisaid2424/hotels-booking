import ExclusiveOffers from "@/components/ExclusiveOffers";
import FeaturedDestination from "@/components/FeaturedDestination";
import Hero from "@/components/Hero";
import NewsLetter from "@/components/NewsLetter";
import RecommendedHotels from "@/components/RecommendedHotels";
import SkeletonCardHotel from "@/components/SkeletonCardHotel";
import Testimonial from "@/components/Testimonial";
import { Suspense } from "react";

const HomePage = () => {
  return (
    <>
      <Hero />
      <Suspense fallback={<SkeletonCardHotel />}>
        <RecommendedHotels />
      </Suspense>
      <Suspense fallback={<SkeletonCardHotel />}>
        <FeaturedDestination />
      </Suspense>
      <ExclusiveOffers />
      <Testimonial />
      <NewsLetter />
    </>
  );
};

export default HomePage;
