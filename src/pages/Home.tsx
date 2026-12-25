import Hero from '@/components/hero/Hero'
import BrandIntro from '@/components/editorial/BrandIntro'
//import FeaturedCollection from '@/components/editorial/FeaturedCollection'
// import ProductGrid from '@/components/products/ProductGrid'
import Testimonials from '@/components/editorial/Testimonial'
// import CraftSection from '@/components/editorial/CraftSection'
// import ParallaxSection from '@/components/editorial/ParallaxSection'
import StorySection from '@/components/editorial/StorySection'
//import InstagramGrid from '@/components/editorial/InstagramGrid'
import CampaignVideo from '@/components/editorial/CampaignVideo'
import PhilosophySection from '@/components/editorial/PhilosophySection'
import Marquee from '@/components/ui/Marquee'
import ReelsSection from '@/components/editorial/ReelsSection'

import {CloserLook,Promises} from '../components/Sections'
import { useCatalog } from '@/lib/catalog'
// import DataLoader from '@/components/ui/DataLoader'

export default function Home() {
  const { marqueeText } = useCatalog()

  return (
    <>
      <Hero />
      <Marquee text={marqueeText}/>
      {/* <StorefrontBanners />  */}
      <BrandIntro />
      {/* <FeaturedCollection /> */}
        <StorySection />
      {/* <ProductGrid /> */}
      <CampaignVideo />
      {/* <CraftSection /> */}
      {/* <ParallaxSection /> */}
        <ReelsSection />
      {/* <InstagramGrid /> */}
        <CloserLook />
   
      <PhilosophySection />
      <Testimonials/>
      <Promises/>
    
    </>
  )
}
