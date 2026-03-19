import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedBlends from "@/components/FeaturedBlends";
import OurStory from "@/components/OurStory";
import SpiceProcess from "@/components/SpiceProcess";
import RecipesCorner from "@/components/RecipesCorner";
import Testimonials from "@/components/Testimonials";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";
import CartDrawer from "@/components/CartDrawer";

export default function Home() {
  return (
    <>
      <Navbar />
      <CartDrawer />
      <main>
        <Hero />
        <FeaturedBlends />
        <OurStory />
        <SpiceProcess />
        <RecipesCorner />
        <Testimonials />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
