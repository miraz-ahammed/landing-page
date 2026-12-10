import {
  Code, Smartphone, Palette, TrendingUp, Cloud, LifeBuoy,
  BadgeCheck, Wallet, Users, Zap, Headphones, ShieldCheck,
} from "lucide-react";

export const site = {
  name: "Nexora",
  tagline: "We build websites and apps that bring you customers.",
  email: "contact.mirazahammed@gmail.com",
  whatsapp: "8801872249768",
  phone: "+880 1872-249768",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Contact", href: "#contact" },
];

export const partners = ["Brightline", "Kothamala", "Orbit Foods", "Padma Pay", "Urban Nest", "Meghna Labs"];

export const services = [
  { icon: Code, title: "Website Development", desc: "Fast business sites and web apps built with Next.js.", points: ["SEO-ready pages", "Admin dashboard", "Payment integration"] },
  { icon: Smartphone, title: "Mobile Apps", desc: "iOS and Android apps from one codebase.", points: ["React Native", "Push notifications", "Store publishing"] },
  { icon: Palette, title: "UI/UX Design", desc: "Clear interfaces your customers understand at first glance.", points: ["Wireframes", "Design system", "Prototype testing"] },
  { icon: TrendingUp, title: "Digital Marketing", desc: "Search and social campaigns tied to real sales numbers.", points: ["SEO & content", "Facebook & Google ads", "Monthly reports"] },
  { icon: Cloud, title: "Cloud & Hosting", desc: "Reliable hosting, backups and deployment pipelines.", points: ["99.9% uptime", "Daily backups", "CDN setup"] },
  { icon: LifeBuoy, title: "Maintenance", desc: "We keep your site updated, secure and quick.", points: ["Bug fixes", "Security updates", "Content changes"] },
];

export const whyUs = [
  { icon: BadgeCheck, title: "Quality service", desc: "Every page is tested on real phones and browsers before launch." },
  { icon: Wallet, title: "Affordable pricing", desc: "Fixed prices up front. No surprise bills." },
  { icon: Users, title: "Professional team", desc: "Designers, developers and testers working on one project." },
  { icon: Zap, title: "Fast delivery", desc: "Most business sites go live within 7 to 14 days." },
  { icon: Headphones, title: "Customer support", desc: "Reach us on WhatsApp and get a reply within hours." },
  { icon: ShieldCheck, title: "Security", desc: "HTTPS, input validation and regular backups by default." },
];

export const stats = [
  { value: 350, suffix: "+", label: "Happy customers" },
  { value: 520, suffix: "+", label: "Projects completed" },
  { value: 8, suffix: " yrs", label: "Years of experience" },
  { value: 98, suffix: "%", label: "Customer satisfaction" },
];

export const projects = [
  { name: "Padma Pay", desc: "Wallet dashboard with live transaction history.", tag: "Fintech", from: "#0b7a78", to: "#12263a" },
  { name: "Orbit Foods", desc: "Online ordering site with delivery tracking.", tag: "E-commerce", from: "#f0a02e", to: "#b8521f" },
  { name: "Urban Nest", desc: "Property listing portal with map search.", tag: "Real estate", from: "#3b5bdb", to: "#0b7a78" },
  { name: "Kothamala", desc: "Learning platform for Bangla video courses.", tag: "Education", from: "#7a3b8f", to: "#f0a02e" },
];

export const plans = [
  { name: "Basic", price: "4,999", note: "For small shops and personal brands", features: ["1-page website", "Mobile responsive", "Contact form", "WhatsApp button", "1 month support"], popular: false },
  { name: "Standard", price: "12,999", note: "For growing businesses", features: ["Up to 6 pages", "Dark / light mode", "Basic SEO setup", "Admin panel", "3 months support"], popular: true },
  { name: "Premium", price: "29,999", note: "For full online stores and apps", features: ["Unlimited pages", "Online payment (Stripe)", "User login", "Advanced SEO", "12 months support"], popular: false },
];

export const testimonials = [
  { name: "Rafiq Ahmed", role: "Owner, Orbit Foods", rating: 5, text: "Our online orders doubled in two months. The site loads fast even on slow mobile data." },
  { name: "Nusrat Jahan", role: "Founder, Kothamala", rating: 5, text: "They explained every step in simple Bangla and delivered a day early." },
  { name: "Tanvir Hasan", role: "CTO, Padma Pay", rating: 4, text: "Clean code, clear communication and quick answers when we needed changes." },
];

export const faqs = [
  { cat: "Payment", q: "What payment methods do you accept?", a: "bKash, Nagad, bank transfer and international cards through Stripe." },
  { cat: "Payment", q: "Do I need to pay everything upfront?", a: "No. We take 40% to start, 40% at design approval and 20% at launch." },
  { cat: "Service", q: "Can you update my existing website?", a: "Yes. We can redesign it or add new features without starting over." },
  { cat: "Service", q: "Will I get support after launch?", a: "Every package includes free support. You can extend it monthly afterwards." },
  { cat: "Delivery", q: "How long will my project take?", a: "A basic site takes about 7 days. Larger projects take 3 to 8 weeks." },
  { cat: "Refund", q: "What is your refund policy?", a: "If we haven't started design work, you get a full refund. After that, we refund the unused milestone payments." },
];