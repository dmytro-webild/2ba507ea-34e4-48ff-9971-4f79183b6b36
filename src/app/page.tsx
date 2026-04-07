"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SplitAbout from '@/components/sections/about/SplitAbout';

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
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Work",
          id: "#portfolio",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="KreativKlick"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="We build websites that get you clients."
      description="Modern websites. Better design. More customers."
      testimonials={[
        {
          name: "Sarah J.",
          handle: "@sarah_j",
          testimonial: "KreativKlick doubled our online lead volume in just two months. Unmatched design.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/professional-portrait-high-quality-dark--1775522639332-b0615879.png",
        },
        {
          name: "Mark D.",
          handle: "@mark_d",
          testimonial: "The best design agency I've worked with. Professional, fast, and results-driven.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/professional-portrait-high-quality-dark--1775522648204-4725d8a2.png",
        },
        {
          name: "Elena R.",
          handle: "@elena_r",
          testimonial: "Finally, an agency that understands conversion as well as they understand aesthetics.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/professional-portrait-high-quality-dark--1775522656387-c4345a19.png",
        },
        {
          name: "Thomas K.",
          handle: "@thomas_k",
          testimonial: "The website they built for us looks incredibly modern and performs even better.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/professional-portrait-high-quality-dark--1775522664031-d4203190.png",
        },
        {
          name: "Laura B.",
          handle: "@laura_b",
          testimonial: "Simply top-notch work. Every pixel feels intentional and high-end.",
          rating: 5,
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/professional-portrait-high-quality-dark--1775522672512-5ff32bdb.png",
        },
      ]}
      buttons={[
        {
          text: "Start your project",
          href: "#contact",
        },
        {
          text: "View our work",
          href: "#portfolio",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/modern-floating-ui-dashboard-cards-with--1775522622424-d7f51574.png?_wi=1"
      avatars={[
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/professional-portrait-high-quality-dark--1775522639332-b0615879.png",
          alt: "Sarah J.",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/professional-portrait-high-quality-dark--1775522648204-4725d8a2.png",
          alt: "Mark D.",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/professional-portrait-high-quality-dark--1775522656387-c4345a19.png",
          alt: "Elena R.",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/professional-portrait-high-quality-dark--1775522664031-d4203190.png",
          alt: "Thomas K.",
        },
        {
          src: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/professional-portrait-high-quality-dark--1775522672512-5ff32bdb.png",
          alt: "Laura B.",
        },
      ]}
      avatarText="Trusted by 100+ growing brands"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="About KreativKlick"
      description="We are KreativKlick – a modern web design agency focused on building websites that don’t just look good, but actually generate customers. We combine clean design, smart structure and conversion-focused thinking."
      bulletPoints={[
        {
          title: "Conversion Focused",
          description: "Every element is designed to drive user action.",
        },
        {
          title: "Modern Aesthetics",
          description: "High-end design that builds authority.",
        },
        {
          title: "High Performance",
          description: "Optimized speed for better retention.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/a-professional-digital-agency-workspace--1775522623460-94efff10.png?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Web Design",
          description: "Clean, modern and professional websites tailored to your brand identity.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/sleek-web-design-mockup-on-a-macbook-pro-1775522623853-bed6b380.png?_wi=1",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/sleek-web-design-mockup-on-a-macbook-pro-1775522623853-bed6b380.png?_wi=2",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/modern-floating-ui-dashboard-cards-with--1775522622424-d7f51574.png?_wi=2",
          imageAlt: "Modern floating UI dashboard cards with vibrant blue and purple neon glow on a dark background, high",
        },
        {
          title: "Website Development",
          description: "Fast, responsive and optimized code for a seamless experience.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/mobile-app-ui-design-showcase-on-high-en-1775522624551-9b1ad044.png?_wi=1",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/mobile-app-ui-design-showcase-on-high-en-1775522624551-9b1ad044.png?_wi=2",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/a-professional-digital-agency-workspace--1775522623460-94efff10.png?_wi=2",
          imageAlt: "A professional digital agency workspace, minimalist, dark mode, cinematic lighting.",
        },
        {
          title: "Conversion Optimization",
          description: "Proven strategies to turn visitors into loyal customers.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/e-commerce-platform-ui-design-on-desktop-1775522621821-8dcc8aa4.png?_wi=1",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/e-commerce-platform-ui-design-on-desktop-1775522621821-8dcc8aa4.png?_wi=2",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/sleek-web-design-mockup-on-a-macbook-pro-1775522623853-bed6b380.png?_wi=3",
          imageAlt: "Sleek web design mockup on a MacBook Pro screen, modern UI.",
        },
      ]}
      showStepNumbers={true}
      title="Our Services"
      description="Transforming your digital presence with high-impact design and development."
    />
  </div>

  <div id="portfolio" data-section="portfolio">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          brand: "Agency",
          name: "Modern SaaS Platform",
          price: "Featured",
          rating: 5,
          reviewCount: "100+",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/sleek-web-design-mockup-on-a-macbook-pro-1775522623853-bed6b380.png?_wi=4",
        },
        {
          id: "2",
          brand: "Tech",
          name: "Creative Portfolio",
          price: "Featured",
          rating: 5,
          reviewCount: "100+",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/mobile-app-ui-design-showcase-on-high-en-1775522624551-9b1ad044.png?_wi=3",
        },
        {
          id: "3",
          brand: "Commerce",
          name: "Global Retail Store",
          price: "Featured",
          rating: 5,
          reviewCount: "100+",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/e-commerce-platform-ui-design-on-desktop-1775522621821-8dcc8aa4.png?_wi=3",
        },
        {
          id: "4",
          brand: "Finance",
          name: "Fintech UI Design",
          price: "Featured",
          rating: 5,
          reviewCount: "100+",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/sleek-web-design-mockup-on-a-macbook-pro-1775522623853-bed6b380.png?_wi=5",
        },
        {
          id: "5",
          brand: "Startup",
          name: "Mobile First App",
          price: "Featured",
          rating: 5,
          reviewCount: "100+",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/mobile-app-ui-design-showcase-on-high-en-1775522624551-9b1ad044.png?_wi=4",
        },
        {
          id: "6",
          brand: "Design",
          name: "Luxury Architecture Site",
          price: "Featured",
          rating: 5,
          reviewCount: "100+",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3C0F5wnHcknqH5ajjmjeWcmN4JU/e-commerce-platform-ui-design-on-desktop-1775522621821-8dcc8aa4.png?_wi=4",
        },
      ]}
      title="Our Work"
      description="Explore some of our recent high-end projects."
    />
  </div>

  <div id="cta" data-section="cta">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Get Started"
      title="Ready for more customers?"
      description="We’ll show you for free how your new website could look."
      buttons={[
        {
          text: "Get a free preview",
          href: "#contact",
        },
        {
          text: "Contact us",
          href: "#contact",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Let's talk"
      title="Contact KreativKlick"
      description="Phone: +49 175 2895869 | Email: p.kueffmann@icloud.com"
      buttons={[
        {
          text: "Send Message",
          onClick: "console.log('Sending...')",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "KreativKlick",
          items: [
            {
              label: "About",
              href: "#about",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Work",
              href: "#portfolio",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Impressum",
              href: "#",
            },
            {
              label: "Datenschutz",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 KreativKlick"
      bottomRightText="All rights reserved"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
