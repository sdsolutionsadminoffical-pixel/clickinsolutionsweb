import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GradingAndChannelsSection } from './components/GradingAndChannelsSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { LaptopGallerySection } from './components/LaptopGallerySection';
import { MobileGallerySection } from './components/MobileGallerySection';
import { ProductsSection } from './components/ProductsSection';
import { SampleLotsSection } from './components/SampleLotsSection';
import type { BuyingChannel, GradeCode } from './data/catalog';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Smartphones');
  const [selectedGrade, setSelectedGrade] = useState<GradeCode>('S1');
  const [enquiryGrade, setEnquiryGrade] = useState<GradeCode | 'Any'>('Any');
  const [selectedChannel, setSelectedChannel] = useState<BuyingChannel>('B2B');
  const [enquiryNotes, setEnquiryNotes] = useState('');

  const scrollToContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquireCategory = (categoryTitle?: string) => {
    if (categoryTitle) {
      setSelectedCategory(categoryTitle);
    }
    scrollToContact();
  };

  const handleEnquireModel = (modelsLine: string) => {
    setSelectedCategory('Smartphones');
    setEnquiryNotes(`Interested in stock & pricing for: ${modelsLine}`);
    scrollToContact();
  };

  const handleEnquireLaptop = (modelsLine: string) => {
    setSelectedCategory('Laptops & iPads');
    setEnquiryNotes(`Interested in stock & pricing for: ${modelsLine}`);
    scrollToContact();
  };

  const handleEnquireLot = (lotDescription: string) => {
    setSelectedCategory('Pre-owned & Box-to-Box');
    setEnquiryNotes(`Interested in sample stock lot: ${lotDescription}`);
    scrollToContact();
  };

  const handleEnquireGrade = (grade: GradeCode) => {
    setSelectedGrade(grade);
    setEnquiryGrade(grade);
    scrollToContact();
  };

  const handleEnquireChannel = (channel: BuyingChannel) => {
    setSelectedChannel(channel);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-white text-[#172033]">
      <Header onContactClick={scrollToContact} />
      <main>
        <Hero onEnquireNow={handleEnquireCategory} />
        <AboutSection />
        <ProductsSection onSelectCategory={handleEnquireCategory} />
        <MobileGallerySection onEnquireModel={handleEnquireModel} />
        <LaptopGallerySection onEnquireLaptop={handleEnquireLaptop} />
        <GradingAndChannelsSection
          selectedGrade={selectedGrade}
          selectedChannel={selectedChannel}
          onSelectGrade={(grade) => {
            setSelectedGrade(grade);
            setEnquiryGrade(grade);
          }}
          onSelectChannel={setSelectedChannel}
          onStartEnquiryWithGrade={handleEnquireGrade}
          onStartEnquiryWithChannel={handleEnquireChannel}
        />
        <SampleLotsSection onEnquireLot={handleEnquireLot} />
        <ContactSection
          selectedCategory={selectedCategory}
          selectedGrade={enquiryGrade}
          selectedChannel={selectedChannel}
          notes={enquiryNotes}
          onCategoryChange={setSelectedCategory}
          onGradeChange={setEnquiryGrade}
          onChannelChange={setSelectedChannel}
          onNotesChange={setEnquiryNotes}
        />
      </main>
      <Footer />
    </div>
  );
}
