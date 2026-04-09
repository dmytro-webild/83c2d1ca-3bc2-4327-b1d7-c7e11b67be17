"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FeatureCardTwentyNine from '@/components/sections/feature/featureCardTwentyNine/FeatureCardTwentyNine';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardEleven from '@/components/sections/metrics/MetricCardEleven';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import { Database, Gauge, Github, Linkedin, ShieldCheck, Star, Twitter, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="blurBottom"
        cardStyle="layered-gradient"
        primaryButtonStyle="flat"
        secondaryButtonStyle="layered"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Features",
          id: "#features",
        },
        {
          name: "Results",
          id: "#results",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Schrödinger Data Fabric"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      title="Data that disappears for attackers"
      description="Schrödinger Data Fabric serves real data to trusted users and undetectable decoys to threats—making stolen data worthless before it leaves your network."
      testimonials={[
        {
          name: "Sarah J.",
          handle: "@security_lead",
          testimonial: "The first security paradigm shift in a decade. We've effectively eliminated data exfiltration risks.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-glasses-portrait_1262-1461.jpg?_wi=1",
        },
        {
          name: "Michael C.",
          handle: "@cto_fintech",
          testimonial: "Deception-based defense is no longer optional. SDF delivers unparalleled visibility.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-bearded-smiling-black-man-wool-suit_613910-16049.jpg?_wi=1",
        },
        {
          name: "Elena R.",
          handle: "@ciso_saas",
          testimonial: "The impact on our breach prevention ROI was immediate. Truly breakthrough technology.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-male-professional-works-desk-corporation_482257-122689.jpg?_wi=1",
        },
        {
          name: "David K.",
          handle: "@soc_architect",
          testimonial: "Automated response and decoy fidelity are best-in-class.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/technician-making-sure-high-tech-facility-data-center-is-appropriately-equipped_482257-94430.jpg?_wi=1",
        },
        {
          name: "Jennifer M.",
          handle: "@enterprise_sec",
          testimonial: "Seamless integration and rock-solid defense posture.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/data-center-software-developer-analyzing-program-logs-metrics-close-up_482257-126787.jpg?_wi=1",
        },
      ]}
      buttons={[
        {
          text: "See the attack demo",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/artificial-intelligence-concept_23-2151977493.jpg"
      imageAlt="Schrödinger Data Fabric Dashboard"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/businesswoman-glasses-portrait_1262-1461.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-bearded-smiling-black-man-wool-suit_613910-16049.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/african-american-male-professional-works-desk-corporation_482257-122689.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/technician-making-sure-high-tech-facility-data-center-is-appropriately-equipped_482257-94430.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/data-center-software-developer-analyzing-program-logs-metrics-close-up_482257-126787.jpg",
          alt: "User 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text-icon",
          text: "Zero Exfiltration",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "Adaptive Deception",
          icon: Zap,
        },
        {
          type: "text-icon",
          text: "Quantum Security",
          icon: Database,
        },
        {
          type: "text-icon",
          text: "Behavioral AI",
          icon: Star,
        },
        {
          type: "text-icon",
          text: "Real-time Detection",
          icon: Gauge,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={true}
      title="Quantum-Inspired Defense Architecture"
      description="Traditional encryption and Zero Trust aren't enough when the adversary is already inside. Schrödinger Data Fabric leverages distributed behavioral AI to observe, analyze, and neutralize threats. By serving high-fidelity decoys to unauthorized entities, we render exfiltrated data completely worthless, ensuring that your core assets remain visible only to legitimate users."
      buttons={[
        {
          text: "Download Whitepaper",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/cybersecurity-digital-padlock-protection-concept_23-2152004113.jpg"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyNine
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      features={[
        {
          title: "AI Behavioral Intelligence",
          description: "Continuous, adaptive profiling of user and entity behavior patterns to detect anomalies instantly.",
          imageSrc: "http://img.b2bpic.net/free-vector/artificial-intelligence-icons-set_1284-12193.jpg?_wi=1",
          titleIconSrc: "Zap",
          buttonText: "Explore",
        },
        {
          title: "Dynamic Decoy Systems",
          description: "Automated deployment of undetectable, high-fidelity decoys that mimic your most sensitive data assets.",
          imageSrc: "http://img.b2bpic.net/free-photo/smartwatch-with-different-types-graphics_1134-417.jpg?_wi=1",
          titleIconSrc: "Shield",
          buttonText: "Explore",
        },
        {
          title: "Invisible Threat Neutralization",
          description: "Detect, track, and neutralize sophisticated attackers before any valuable data leaves your network.",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-gradient-infographic-with-stats_52683-8683.jpg?_wi=1",
          titleIconSrc: "Eye",
          buttonText: "Explore",
        },
      ]}
      title="Paradigm Shift in Threat Prevention"
      description="Eliminate attacker incentives through advanced deception and real-time behavioral intelligence."
    />
  </div>

  <div id="results" data-section="results">
      <MetricCardEleven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "99%",
          title: "Breach Impact Reduction",
          description: "Measured in pilot enterprise deployments over 12 months.",
          imageSrc: "http://img.b2bpic.net/free-vector/artificial-intelligence-icons-set_1284-12193.jpg?_wi=2",
        },
        {
          id: "m2",
          value: "2.4x",
          title: "Earlier Detection Rate",
          description: "Compared to traditional signature-based detection frameworks.",
          imageSrc: "http://img.b2bpic.net/free-photo/smartwatch-with-different-types-graphics_1134-417.jpg?_wi=2",
        },
        {
          id: "m3",
          value: "0",
          title: "Successful Data Theft",
          description: "In all simulated attacks against the full SDF fabric.",
          imageSrc: "http://img.b2bpic.net/free-vector/flat-gradient-infographic-with-stats_52683-8683.jpg?_wi=2",
        },
      ]}
      title="Quantifiable Risk Reduction"
      description="Transform your security posture from reactive defense to proactive, incentive-erasing disruption."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardFive
      textboxLayout="split-description"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Sarah J.",
          date: "Jan 2025",
          title: "CISO",
          quote: "The first security paradigm shift in a decade. We've effectively eliminated data exfiltration risks.",
          tag: "Trusted",
          avatarSrc: "http://img.b2bpic.net/free-photo/businesswoman-glasses-portrait_1262-1461.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-glasses-portrait_1262-1461.jpg?_wi=2",
        },
        {
          id: "t2",
          name: "Michael C.",
          date: "Dec 2024",
          title: "CTO",
          quote: "Deception-based defense is no longer optional. SDF delivers unparalleled visibility.",
          tag: "Trusted",
          avatarSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-bearded-smiling-black-man-wool-suit_613910-16049.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-bearded-smiling-black-man-wool-suit_613910-16049.jpg?_wi=2",
        },
        {
          id: "t3",
          name: "Elena R.",
          date: "Nov 2024",
          title: "CISO",
          quote: "The impact on our breach prevention ROI was immediate. Truly breakthrough technology.",
          tag: "Trusted",
          avatarSrc: "http://img.b2bpic.net/free-photo/african-american-male-professional-works-desk-corporation_482257-122689.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/african-american-male-professional-works-desk-corporation_482257-122689.jpg?_wi=2",
        },
        {
          id: "t4",
          name: "David K.",
          date: "Oct 2024",
          title: "Architect",
          quote: "Automated response and decoy fidelity are best-in-class.",
          tag: "Trusted",
          avatarSrc: "http://img.b2bpic.net/free-photo/technician-making-sure-high-tech-facility-data-center-is-appropriately-equipped_482257-94430.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/technician-making-sure-high-tech-facility-data-center-is-appropriately-equipped_482257-94430.jpg?_wi=2",
        },
        {
          id: "t5",
          name: "Jennifer M.",
          date: "Sep 2024",
          title: "Security Lead",
          quote: "Seamless integration and rock-solid defense posture.",
          tag: "Trusted",
          avatarSrc: "http://img.b2bpic.net/free-photo/data-center-software-developer-analyzing-program-logs-metrics-close-up_482257-126787.jpg",
          imageSrc: "http://img.b2bpic.net/free-photo/data-center-software-developer-analyzing-program-logs-metrics-close-up_482257-126787.jpg?_wi=2",
        },
      ]}
      title="Trusted by Enterprise Leaders"
      description="Organizations globally are shifting to Schrödinger to out-think sophisticated adversaries."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Get Started"
      title="Eliminate Data Theft Incentives"
      description="Ready to see how Schrödinger Data Fabric can revolutionize your security operations? Schedule your demo with our enterprise team today."
      buttons={[
        {
          text: "Schedule a Demo",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Schrödinger Data Fabric"
      copyrightText="© 2025 Schrödinger SDF. All rights reserved."
      socialLinks={[
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
        {
          icon: Linkedin,
          href: "#",
          ariaLabel: "LinkedIn",
        },
        {
          icon: Github,
          href: "#",
          ariaLabel: "GitHub",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
