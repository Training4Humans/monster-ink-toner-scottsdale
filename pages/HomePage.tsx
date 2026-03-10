
import React from 'react';
import Hero from '../components/Hero';
import ShippingStrip from '../components/ShippingStrip';
import TrustBar from '../components/TrustBar';
import ServiceGrid from '../components/ServiceGrid';
import HowToChoose from '../components/HowToChoose';
import BrandCarousel from '../components/BrandCarousel';
import ReviewCarousel from '../components/ReviewCarousel';
import HowItWorks from '../components/HowItWorks';
import BlogStrip from '../components/BlogStrip';
import FAQ from '../components/FAQ';
import { BUSINESS, SITE } from '../businessConfig';

const HomePage: React.FC = () => (
    <main className="flex-grow">
        <Hero />
        <ShippingStrip />
        <TrustBar />
        <ServiceGrid />
        {SITE.easyOrder && <HowToChoose />}
        <BrandCarousel />
        <ReviewCarousel />
        <HowItWorks />
        <BlogStrip />
        <FAQ />
        {/* Google Maps */}
        <div id="contact" className="w-full h-[420px] border-t border-slate-200">
            <iframe
                title={`${BUSINESS.name} Location`}
                src={BUSINESS.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
            />
        </div>
    </main>
);

export default HomePage;
