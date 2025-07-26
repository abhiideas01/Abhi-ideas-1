import Feature from "@/components/landing/Features";
import Hero from "@/components/landing/Hero";
import HomeProjectCard from "@/components/landing/HomeProjectCard";
import ReviewComponent from "@/components/landing/ReviewComponents";
import FAQ from "@/components/landing/FAQ";
export default function Home() {
  return (
    <div className="h-auto">
      <Hero />
      <Feature/>
      <HomeProjectCard/>
      
      <ReviewComponent/> 
      <FAQ/>
    </div>
  );
}
