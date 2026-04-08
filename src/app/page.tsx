"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TestimonialCardSixteen from '@/components/sections/testimonial/TestimonialCardSixteen';
import { CheckCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="pill"
        contentWidth="compact"
        sizing="mediumLargeSizeLargeTitles"
        background="floatingGradient"
        cardStyle="glass-depth"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        { name: "Home", id: "#hero" },
        { name: "About", id: "#about" },
        { name: "Services", id: "#services" },
        { name: "Testimonials", id: "#testimonials" },
        { name: "Contact", id: "#contact" },
      ]}
      brandName="CreativeClick"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="We build websites that get you clients."
      description="Modern websites. Better Design. More customers."
      testimonials={[]}
      buttons={[]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/modern-floating-ui-dashboard-cards-with--1775522622424-d7f51574.png"
      avatars={[]}
      avatarText="Trusted by 100+ growing brands"
      titleClassName="text-white"
      descriptionClassName="text-white"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="About CreativeClick"
      description="We are CreativeClick – a modern web design agency focused on building websites that don’t just look good, but actually generate customers. We combine clean design, smart structure and conversion-focused thinking."
      bulletPoints={[
        { title: "Conversion Focused", description: "Every element is designed to drive user action." },
        { title: "Modern Aesthetics", description: "High-end design that builds authority." },
        { title: "High Performance", description: "Optimized speed for better retention." },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/a-professional-digital-agency-workspace--1775522623460-94efff10.png"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSixteen
      title="What our clients say"
      description="Hear from brands we have helped grow."
      useInvertedBackground={true}
      animationType="slide-up"
      textboxLayout="default"
      kpiItems={[
        { value: "50+", label: "Projects Completed" },
        { value: "95%", label: "Client Satisfaction" },
        { value: "2x", label: "Average Conversion Increase" }
      ]}
      testimonials={[
        { id: "t1", name: "Sarah J.", role: "Founder", company: "TechFlow", rating: 5 },
        { id: "t2", name: "Mark R.", role: "CEO", company: "RetailCo", rating: 5 }
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Web Design",          description: "Clean, modern and professional websites tailored to your brand identity.",          phoneOne: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/sleek-web-design-mockup-on-a-macbook-pro-1775522623853-bed6b380.png?_wi=1" },
          phoneTwo: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/sleek-web-design-mockup-on-a-macbook-pro-1775522623853-bed6b380.png?_wi=2" },
        },
        {
          title: "Website Development",          description: "Fast, responsive and optimized code for a seamless experience.",          phoneOne: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/mobile-app-ui-design-showcase-on-high-en-1775522624551-9b1ad044.png?_wi=1" },
          phoneTwo: { imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/mobile-app-ui-design-showcase-on-high-en-1775522624551-9b1ad044.png?_wi=2" },
        },
      ]}
      showStepNumbers={true}
      title="Our Services"
      description="Transforming your digital presence with high-impact design and development."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{ variant: "plain" }}
      tag="Let's talk"
      title="Contact CreativeClick"
      description="Phone: +49 175 2895869 | Email: p.kueffmann@icloud.com"
      buttons={[
        { text: "Send Message", onClick: () => console.log('Sending...') },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "CreativeClick",          items: [
            { label: "About", href: "#about" },
            { label: "Services", href: "#services" },
          ],
        },
        {
          title: "Legal",          items: [
            { label: "Impressum", href: "#" },
            { label: "Datenschutz", href: "#" },
          ],
        },
      ]}
      bottomLeftText="© 2024 CreativeClick"
      bottomRightText="All rights reserved"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}