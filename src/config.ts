// Site Configuration
// Replace placeholder values with your actual content

export interface SiteConfig {
  language: string;
  siteTitle: string;
  siteDescription: string;
}

export const siteConfig: SiteConfig = {
  language: "en",
  siteTitle: "Alex Morgan | Creative Designer & Developer",
  siteDescription: "Portfolio of Alex Morgan - Creative Designer and Full-Stack Developer specializing in brand identity, web design, and digital experiences.",
};

// Hero Section
export interface HeroConfig {
  backgroundText: string;
  heroImage: string;
  heroImageAlt: string;
  overlayText: string;
  brandName: string;
  navLinks: { label: string; href: string }[];
}

export const heroConfig: HeroConfig = {
  backgroundText: "CREATIVE",
  heroImage: "/hero-model.png",
  heroImageAlt: "Alex Morgan - Creative Designer",
  overlayText: "Crafted with passion",
  brandName: "ALEX MORGAN",
  navLinks: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
};

// Intro Grid Section
export interface PortfolioImage {
  src: string;
  alt: string;
}

export interface IntroGridConfig {
  titleLine1: string;
  titleLine2: string;
  description: string;
  portfolioImages: PortfolioImage[];
  accentText: string;
}

export const introGridConfig: IntroGridConfig = {
  titleLine1: "Designing",
  titleLine2: "Experiences",
  description: "I craft digital experiences that blend aesthetics with functionality. From brand identities to immersive web applications, every project is an opportunity to create something meaningful.",
  portfolioImages: [
    { src: "/portfolio-1.jpg", alt: "Architectural photography project" },
    { src: "/portfolio-2.jpg", alt: "Luxury product photography" },
    { src: "/portfolio-3.jpg", alt: "Fashion editorial project" },
    { src: "/portfolio-4.jpg", alt: "Interior design photography" },
    { src: "/portfolio-5.jpg", alt: "Nature landscape photography" },
  ],
  accentText: "Selected Works - 2024",
};

// Featured Projects Section
export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  image: string;
  description: string;
}

export interface FeaturedProjectsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  viewAllText: string;
  viewAllHref: string;
  viewProjectText: string;
  projects: Project[];
}

export const featuredProjectsConfig: FeaturedProjectsConfig = {
  subtitle: "Featured Work",
  titleRegular: "Selected",
  titleItalic: "Projects",
  viewAllText: "View All Projects",
  viewAllHref: "#work",
  viewProjectText: "View Project",
  projects: [
    {
      id: 1,
      title: "Lumina Atelier",
      category: "Brand Identity",
      year: "2024",
      image: "/project-1.jpg",
      description: "Complete brand identity system for a luxury wellness studio, including logo design, stationery, and brand guidelines.",
    },
    {
      id: 2,
      title: "Eclipse Creative",
      category: "Web Design",
      year: "2024",
      image: "/project-2.jpg",
      description: "Award-winning portfolio website for a creative agency featuring immersive animations and case studies.",
    },
    {
      id: 3,
      title: "Fitness Fusion",
      category: "App Design",
      year: "2023",
      image: "/project-3.jpg",
      description: "Mobile fitness application with personalized workout plans, progress tracking, and social features.",
    },
    {
      id: 4,
      title: "Lumière Dorée",
      category: "Packaging",
      year: "2023",
      image: "/project-4.jpg",
      description: "Premium packaging design for a luxury skincare brand, focusing on sustainable materials and elegant unboxing.",
    },
  ],
};

// Services Section
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
}

export interface ServicesConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2Italic: string;
  description: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  subtitle: "What I Offer",
  titleLine1: "Services That",
  titleLine2Italic: "Elevate Your Brand",
  description: "I provide end-to-end creative solutions that help businesses stand out in the digital landscape. From concept to execution, every detail is crafted with precision.",
  services: [
    {
      iconName: "Diamond",
      title: "Brand Identity",
      description: "Logo design, visual systems, brand guidelines, and comprehensive identity packages that capture your essence.",
    },
    {
      iconName: "Sparkles",
      title: "Web Design",
      description: "Responsive, user-centric websites with stunning visuals and seamless interactions that convert visitors.",
    },
    {
      iconName: "Camera",
      title: "Photography",
      description: "Professional product, portrait, and lifestyle photography that tells your brand's unique story.",
    },
    {
      iconName: "Users",
      title: "UI/UX Design",
      description: "Intuitive interfaces and delightful user experiences backed by research and testing.",
    },
  ],
};

// Why Choose Me Section
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface FeatureCard {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

export interface WhyChooseMeConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  statsLabel: string;
  stats: StatItem[];
  featureCards: FeatureCard[];
  wideImage: string;
  wideImageAlt: string;
  wideTitle: string;
  wideDescription: string;
}

export const whyChooseMeConfig: WhyChooseMeConfig = {
  subtitle: "Why Work With Me",
  titleRegular: "Creating",
  titleItalic: "With Purpose",
  statsLabel: "By The Numbers",
  stats: [
    { value: 8, suffix: "+", label: "Years Experience" },
    { value: 150, suffix: "+", label: "Projects Completed" },
    { value: 50, suffix: "+", label: "Happy Clients" },
    { value: 12, suffix: "", label: "Design Awards" },
  ],
  featureCards: [
    {
      image: "/feature-1.jpg",
      imageAlt: "Creative collaboration",
      title: "Collaborative Approach",
      description: "I believe the best work comes from true partnership. Your vision combined with my expertise creates extraordinary results.",
    },
    {
      image: "/feature-2.jpg",
      imageAlt: "Attention to detail",
      title: "Pixel-Perfect Detail",
      description: "Every element is meticulously crafted. From typography to animations, nothing escapes my attention to detail.",
    },
  ],
  wideImage: "/wide-image.jpg",
  wideImageAlt: "Modern creative studio workspace",
  wideTitle: "A Space for Innovation",
  wideDescription: "My studio is where ideas come to life. Equipped with the latest tools and a passion for creativity, I transform concepts into reality.",
};

// Testimonials Section
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
}

export interface TestimonialsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  testimonials: Testimonial[];
}

export const testimonialsConfig: TestimonialsConfig = {
  subtitle: "Client Stories",
  titleRegular: "What They",
  titleItalic: "Say About Me",
  testimonials: [
    {
      id: 1,
      name: "Sarah Chen",
      role: "CEO, Lumina Wellness",
      image: "/testimonial-1.jpg",
      quote: "Alex transformed our brand from ordinary to extraordinary. The attention to detail and creative vision exceeded all our expectations. Our new identity has helped us attract premium clients.",
    },
    {
      id: 2,
      name: "Marcus Webb",
      role: "Founder, TechStart Inc",
      image: "/testimonial-2.jpg",
      quote: "Working with Alex was a game-changer for our startup. The website design perfectly captured our innovative spirit and helped us secure our Series A funding. Highly recommended!",
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: "Creative Director, Vogue Studio",
      image: "/testimonial-3.jpg",
      quote: "Alex's photography work is simply stunning. Every shot tells a story and evokes emotion. The campaign images elevated our brand to a whole new level of sophistication.",
    },
  ],
};

// FAQ Section
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  ctaText: string;
  ctaButtonText: string;
  ctaHref: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  subtitle: "Common Questions",
  titleRegular: "Frequently",
  titleItalic: "Asked Questions",
  ctaText: "Still have questions?",
  ctaButtonText: "Get in Touch",
  ctaHref: "#contact",
  faqs: [
    {
      id: "faq-1",
      question: "What is your design process?",
      answer: "My process begins with discovery - understanding your goals, audience, and brand essence. From there, I move through concept development, design iterations, and final execution. Throughout, I maintain open communication to ensure we're aligned every step of the way.",
    },
    {
      id: "faq-2",
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on scope and complexity. A brand identity typically takes 4-6 weeks, while a full website design can range from 6-12 weeks. I'll provide a detailed timeline during our initial consultation.",
    },
    {
      id: "faq-3",
      question: "Do you work with clients internationally?",
      answer: "Absolutely! I work with clients worldwide. Video calls, shared project boards, and flexible scheduling make remote collaboration seamless and effective.",
    },
    {
      id: "faq-4",
      question: "What are your rates?",
      answer: "I offer project-based pricing tailored to your specific needs. After understanding your requirements, I'll provide a detailed proposal with transparent pricing. I believe in delivering value that exceeds your investment.",
    },
    {
      id: "faq-5",
      question: "Can you help with ongoing support?",
      answer: "Yes! I offer retainer packages for ongoing design support, website maintenance, and brand evolution. Many clients choose to continue our partnership long after the initial project is complete.",
    },
  ],
};

// Footer Section
export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  logoText: string;
  contactLabel: string;
  email: string;
  locationText: string;
  navigationLabel: string;
  navLinks: FooterLink[];
  socialLabel: string;
  socialLinks: SocialLink[];
  tagline: string;
  copyright: string;
  bottomLinks: FooterLink[];
}

export const footerConfig: FooterConfig = {
  logoText: "ALEX MORGAN",
  contactLabel: "Get in Touch",
  email: "hello@alexmorgan.design",
  locationText: "San Francisco, CA\nUnited States",
  navigationLabel: "Navigation",
  navLinks: [
    { label: "Home", href: "#" },
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ],
  socialLabel: "Follow Along",
  socialLinks: [
    { iconName: "Instagram", href: "https://instagram.com", label: "Instagram" },
    { iconName: "Twitter", href: "https://twitter.com", label: "Twitter" },
    { iconName: "Linkedin", href: "https://linkedin.com", label: "LinkedIn" },
    { iconName: "Mail", href: "mailto:hello@alexmorgan.design", label: "Email" },
  ],
  tagline: "Creating digital experiences\nthat inspire and delight",
  copyright: "© 2024 Alex Morgan. All rights reserved.",
  bottomLinks: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
  ],
};
