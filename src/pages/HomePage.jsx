import Hero from "../components/Hero/Hero";
import CollectionCircles from "../components/CollectionCircles/CollectionCircles";
import SneakersKicks from "../components/SneakersKicks/SneakersKicks";
import BannerCTA from "../components/BannerCTA/BannerCTA";
import Ticker from "../components/Ticker/Ticker";
import BootsSection from "../components/BootsSection/BootsSection";
import TimelessGrid from "../components/TimelessGrid/TimelessGrid";
import DiscountScroll from "../components/DiscountScroll/DiscountScroll";
import SaveBig from "../components/SaveBig/SaveBig";
import CTABar from "../components/CTABar/CTABar";
import BrandsRow from "../components/BrandsRow/BrandsRow";
import BlogGrid from "../components/BlogGrid/BlogGrid";
import Newsletter from "../components/Newsletter/Newsletter";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <CollectionCircles />
      <SneakersKicks />
      <BannerCTA />
      <Ticker />
      <BootsSection />
      <TimelessGrid />
      <DiscountScroll />
      <SaveBig />
      <CTABar />
      <BrandsRow />
      <BlogGrid />
      <Newsletter />
    </main>
  );
}
