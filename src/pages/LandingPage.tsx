import { useState } from 'react';
import { LandingNavbar } from '../components/landing/LandingNavbar';
import { HeroSection } from '../components/landing/HeroSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { FeaturesGridSection } from '../components/landing/FeaturesGridSection';
import { ControlSection } from '../components/landing/ControlSection';
import { ShopTabsSection } from '../components/landing/ShopTabsSection';
import { FaqSection } from '../components/landing/FaqSection';
import { ContactSection } from '../components/landing/ContactSection';
import { LandingFooter } from '../components/landing/LandingFooter';

export function LandingPage() {
  const [activeShopTab, setActiveShopTab] = useState('clothing');

  return (
    <div className="min-h-screen bg-surface text-ink-primary">
      <LandingNavbar onSelectShopTab={setActiveShopTab} />
      <main id="main-content">
        <HeroSection />
        <HowItWorksSection />
        <FeaturesGridSection />
        <ControlSection />
        <ShopTabsSection
          activeTabId={activeShopTab}
          onTabChange={setActiveShopTab}
        />
        <FaqSection />
        <ContactSection />
      </main>
      <LandingFooter onSelectShop={setActiveShopTab} />
    </div>
  );
}
