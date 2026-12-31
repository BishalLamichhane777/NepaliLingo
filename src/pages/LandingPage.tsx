import { useState } from 'react';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { HeroSection } from '../components/landing/HeroSection';
import { ChannelsSection } from '../components/landing/ChannelsSection';
import { PlateSection } from '../components/landing/PlateSection';
import { ShopTabsSection } from '../components/landing/ShopTabsSection';
import { FeaturesGridSection } from '../components/landing/FeaturesGridSection';
import { PhoneEdgeSection } from '../components/landing/PhoneEdgeSection';
import { WhoItsForSection } from '../components/landing/WhoItsForSection';
import { WhySection } from '../components/landing/WhySection';
import { FaqSection } from '../components/landing/FaqSection';
import { ContactSection } from '../components/landing/ContactSection';
import { LandingFooter } from '../components/landing/LandingFooter';

export function LandingPage() {
  const [activeShopTab, setActiveShopTab] = useState('clothing');

  return (
    <div className="min-h-screen bg-white text-brand-text">
      <LandingNavbar onSelectShopTab={setActiveShopTab} />
      <main id="main-content">
        <HeroSection />
        <PlateSection />
        <ChannelsSection />
        <ShopTabsSection
          activeTabId={activeShopTab}
          onTabChange={setActiveShopTab}
        />
        <FeaturesGridSection />
        <PhoneEdgeSection />
        <WhoItsForSection onSelectShop={setActiveShopTab} />
        <WhySection />
        <FaqSection />
        <ContactSection />
      </main>
      <LandingFooter onSelectShop={setActiveShopTab} />
    </div>
  );
}
