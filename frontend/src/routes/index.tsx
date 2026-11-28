import { createFileRoute, Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  BatteryMedium,
  Bot,
  Building2,
  Check,
  CircleDot,
  ClipboardCheck,
  Film,
  GraduationCap,
  Hospital,
  Hotel,
  ClipboardList,
  MapPin,
  Menu,
  MessageCircle,
  Play,
  ShieldCheck,
  ShoppingBag,
  Signal,
  Sparkles,
  TrainFront,
  Trees,
  Utensils,
  Users,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react";
import { useLayoutEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusOps AI | Cleanliness intelligence for public places" },
      {
        name: "description",
        content:
          "Discover public places, report cleanliness issues, and coordinate maintenance with CampusOps AI.",
      },
    ],
  }),
  component: Landing,
});

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Explore Places", href: "#explore-places" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "AI Intelligence", href: "#ai-intelligence" },
  { label: "For Businesses", href: "#for-businesses" },
  { label: "About", href: "#about" },
];

const logoStrip: Array<{ label: string; icon: LucideIcon }> = [
  { label: "Shopping malls", icon: ShoppingBag },
  { label: "Cinema halls", icon: Film },
  { label: "Restaurants", icon: Utensils },
  { label: "Hospitals", icon: Hospital },
  { label: "Schools & colleges", icon: GraduationCap },
  { label: "Hotels", icon: Hotel },
  { label: "Parks & gardens", icon: Trees },
  { label: "Public facilities", icon: Building2 },
];

const platformFeatures: FeatureCard[] = [
  {
    icon: MapPin,
    title: "Explore public places",
    text: "Browse illustrative place profiles across public facilities and Indian cities.",
  },
  {
    icon: AlertCircle,
    title: "Report cleanliness issues",
    text: "Share a location, issue category, description and optional image in the current demo.",
  },
  {
    icon: Bot,
    title: "AI-assisted analysis",
    text: "Gemini issue analysis is planned and is not connected in the current application.",
  },
  {
    icon: BarChart3,
    title: "Coordinate maintenance",
    text: "Administrators can assign illustrative complaints and staff can update linked task status.",
  },
];

const workflowSteps = [
  {
    number: "01",
    label: "In current demo",
    title: "Discover a place",
    text: "Explore illustrative public place profiles and sample cleanliness information.",
  },
  {
    number: "02",
    label: "Form experience",
    title: "Report a concern",
    text: "Choose a place, describe a cleanliness issue and add an optional photo to the form.",
  },
  {
    number: "03",
    label: "Planned capability",
    title: "Analyse with AI",
    text: "Gemini analysis of descriptions and photos is a planned feature, not a live result today.",
  },
  {
    number: "04",
    label: "Local workspace demo",
    title: "Review and assign",
    text: "Administrators can search records, set priorities and assign work to staff.",
  },
  {
    number: "05",
    label: "Local workspace demo",
    title: "Update maintenance",
    text: "Maintenance teams can update the status of their linked illustrative tasks.",
  },
  {
    number: "06",
    label: "Local workspace demo",
    title: "Record resolution evidence",
    text: "Staff can add an illustrative completion note while the original complaint history remains linked.",
  },
];

const problemItems = [
  {
    icon: MessageCircle,
    title: "Concerns go unseen",
    text: "Visitors may notice cleanliness problems without knowing where to report them.",
  },
  {
    icon: ClipboardList,
    title: "Priorities are unclear",
    text: "Teams can lack a shared view of issue location, urgency and current status.",
  },
  {
    icon: Users,
    title: "Handoffs are hard to follow",
    text: "Administrators and maintenance teams need a clear way to see who owns the next step.",
  },
  {
    icon: Activity,
    title: "Follow-through lacks visibility",
    text: "People need a clearer record of how an issue moves from report to resolution.",
  },
];

const categories: FeatureCard[] = [
  {
    icon: ShoppingBag,
    title: "Shopping malls",
    text: "Shared corridors, food courts and public washrooms.",
  },
  {
    icon: Film,
    title: "Cinema halls",
    text: "Lobbies, auditoriums and visitor facilities.",
  },
  {
    icon: Utensils,
    title: "Restaurants",
    text: "Dining spaces, kitchens and customer areas.",
  },
  {
    icon: Hospital,
    title: "Hospitals",
    text: "Waiting areas, corridors and public facilities.",
  },
  {
    icon: GraduationCap,
    title: "Schools & colleges",
    text: "Classrooms, common areas and campus facilities.",
  },
  {
    icon: Hotel,
    title: "Hotels",
    text: "Guest areas, shared spaces and washrooms.",
  },
  {
    icon: Trees,
    title: "Parks & gardens",
    text: "Public paths, seating and recreation areas.",
  },
  {
    icon: TrainFront,
    title: "Transit & public facilities",
    text: "Bus and railway stations, public washrooms and more.",
  },
];

const reasons = [
  {
    label: "Public issue visibility",
    text: "Give visitors a clear starting point to share a cleanliness concern.",
    icon: MapPin,
  },
  {
    label: "Structured follow-through",
    text: "Connect complaint status, staff assignments and maintenance updates.",
    icon: ClipboardCheck,
  },
  {
    label: "AI-assisted direction",
    text: "Planned analysis can help teams sort issues and consider next steps.",
    icon: Sparkles,
  },
];

const faqs = [
  {
    question: "What is CampusOps AI?",
    answer:
      "CampusOps AI is being developed as a cleanliness intelligence and management platform for public places across India.",
  },
  {
    question: "What can I use it for?",
    answer:
      "The current in-app demonstration includes place profiles, an issue form, administrator complaint management, maintenance task coordination and calculated sample analytics.",
  },
  {
    question: "Is my data secure?",
    answer:
      "The current product experience uses illustrative records and local browser storage. It does not yet provide a production backend or shared multi-user data.",
  },
  {
    question: "Who is CampusOps AI for?",
    answer:
      "It is intended for visitors, students, facility administrators and maintenance teams responsible for public places.",
  },
  {
    question: "Can it help me find the right campus service?",
    answer:
      "Gemini-powered complaint and photo analysis is planned. The current application does not produce live AI analysis.",
  },
];

function Landing() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useLandingAnimations();

  return (
    <main className="zentivo-landing campusops-public-site min-h-screen overflow-hidden text-foreground">
      <section id="home" className="zentivo-hero relative min-h-screen overflow-hidden">
        <header className={`zentivo-nav-wrap ${mobileMenuOpen ? "is-menu-open" : ""}`}>
          <a href="#home" className="zentivo-brand-pill" aria-label="CampusOps AI home">
            <img className="brand-mark" src="/playstore.png" alt="" />
            <span>CampusOps AI</span>
          </a>
          <nav className="zentivo-nav" id="primary-navigation" aria-label="Main navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="nav-chip"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="marketing-nav-actions">
            <Link to="/app" className="nav-cta">
              <span className="button-label-roller">
                <span className="button-label-track">
                  <span>Try Live Demo</span>
                  <span aria-hidden="true">Try Live Demo</span>
                </span>
              </span>
              <ArrowUpRight className="nav-cta-arrow h-5 w-5" />
            </Link>
            <button
              type="button"
              className="marketing-menu-toggle"
              aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileMenuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </header>

        <div className="hero-ambient" aria-hidden="true" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center px-5 pb-0 pt-32 text-center sm:px-8 lg:px-10 lg:pt-40">
          <p className="marketing-eyebrow">
            <span /> Cleanliness intelligence for public places
          </p>
          <h1 className="hero-title max-w-5xl text-4xl font-normal leading-[0.98] tracking-normal text-slate-950 sm:text-5xl lg:text-[4.05rem]">
            Turning Cleanliness Concerns Into Intelligent Action.
          </h1>
          <p className="hero-subtitle mt-5 max-w-3xl text-sm font-medium leading-6 text-slate-700/70 sm:text-base">
            Discover public places, report cleanliness issues and use AI-powered intelligence to
            help organisations identify problems, prioritise maintenance and improve hygiene
            standards.
          </p>

          <div className="hero-actions mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#explore-places" className="hero-primary">
              <span className="button-label-roller">
                <span className="button-label-track">
                  <span>Explore CampusOps</span>
                  <span aria-hidden="true">Explore CampusOps</span>
                </span>
              </span>
              <ArrowUpRight className="hero-button-icon h-5 w-5" />
            </a>
            <Link to="/app" className="hero-secondary">
              <span className="ai-icon-wrap">
                <Play className="hero-ai-icon h-5 w-5" />
              </span>
              <span className="button-label-roller">
                <span className="button-label-track">
                  <span>Try Live Demo</span>
                  <span aria-hidden="true">Try Live Demo</span>
                </span>
              </span>
            </Link>
          </div>

          <div className="hero-stage hero-showcase relative mt-7 w-full">
            <HeroFloatCard
              icon={MapPin}
              title="Illustrative place profiles"
              text="Fictional examples · sample information"
              className="hero-voice-card"
            />
            <div className="hero-device">
              <img src="/anga-phone-hand-blank.png" alt="" className="hero-device-frame" />
              <span className="hero-device-screen" aria-hidden="true">
                <span className="hero-phone-status">
                  <span className="hero-phone-time">9:41</span>
                  <span className="hero-phone-island" />
                  <span className="hero-phone-indicators">
                    <Signal />
                    <Wifi />
                    <BatteryMedium />
                  </span>
                </span>
                <img src="/demo/campusops-home.svg" alt="" />
              </span>
            </div>
            <HeroFloatCard
              icon={ClipboardCheck}
              title="Connected issue workflow"
              text="An illustrative view of the product direction"
              className="hero-rag-card"
            />
          </div>
          <p className="marketing-preview-note">
            Illustrative interface preview · records shown in the application are sample information
          </p>
        </div>
      </section>

      <LogoStrip />

      <section id="problem" className="zentivo-section marketing-problem-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="The challenge"
            title="Cleanliness concerns deserve a clear path forward."
            text="When reports, priorities and team updates live in separate places, it can be harder to see what needs attention and what happens next."
          />
          <div className="marketing-card-grid marketing-problem-grid">
            {problemItems.map((item) => (
              <article className="zentivo-card marketing-info-card" key={item.title}>
                <span className="feature-icon">
                  <item.icon className="h-6 w-6" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="zentivo-section marketing-workflow-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="How it works"
            title="From a public concern to a visible next step."
            text="The product connects place discovery, issue reporting and maintenance coordination. AI analysis is planned and clearly marked below."
          />
          <div className="workflow-timeline-panel marketing-workflow-panel">
            <div className="marketing-step-grid">
              {workflowSteps.map((step) => (
                <article className="workflow-timeline-step marketing-step-card" key={step.number}>
                  <span>{step.number}</span>
                  <div>
                    <small>{step.label}</small>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="marketing-disclosure">
              <CircleDot aria-hidden="true" /> Current workspace actions use illustrative records
              stored in this browser.
            </p>
          </div>
        </div>
      </section>

      <section id="explore-places" className="zentivo-section marketing-places-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Explore places"
            title="One platform vision for many kinds of public spaces."
            text="CampusOps AI is being shaped for public facilities across India, from places people visit every day to essential community services."
          />
          <div className="marketing-place-showcase">
            <div className="marketing-place-copy">
              <span className="marketing-status-pill">
                <MapPin aria-hidden="true" /> Place discovery in the current demo
              </span>
              <h3>Find a place. Understand its cleanliness information.</h3>
              <p>
                Explore fictional place profiles, sample ratings, reviews and complaint histories.
                The information is illustrative and is not verified public feedback.
              </p>
              <Link to="/app" className="marketing-text-link">
                Explore places in the app <ArrowUpRight aria-hidden="true" />
              </Link>
              <div
                className="marketing-city-list"
                aria-label="Example cities in the sample dataset"
              >
                {["Noida", "Delhi", "Mumbai", "Jaipur", "Lucknow", "Bengaluru"].map((city) => (
                  <span key={city}>{city}</span>
                ))}
              </div>
            </div>
            <div className="marketing-place-visual">
              <img src="/feature-phone-cloud.png" alt="" className="marketing-phone-art" />
              <div className="marketing-place-screen">
                <img
                  src="/demo/campusops-home.svg"
                  alt="Illustrative CampusOps AI place and service interface preview"
                  loading="lazy"
                />
              </div>
              <span className="marketing-image-caption">
                Illustrative interface · sample records
              </span>
            </div>
          </div>
          <div className="category-grid marketing-category-grid">
            {categories.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} category />
            ))}
          </div>
        </div>
      </section>

      <section id="ai-intelligence" className="zentivo-section marketing-ai-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="marketing-ai-panel">
            <div className="marketing-ai-copy">
              <span className="marketing-status-pill marketing-planned-pill">
                <Sparkles aria-hidden="true" /> Planned capability · Gemini not connected
              </span>
              <h2>AI that helps teams understand the issue sooner.</h2>
              <p>
                Gemini-powered analysis is planned for submitted descriptions and photographs. It is
                intended to suggest useful structure for a human team to review, not to
                independently verify hygiene or determine an outcome.
              </p>
              <ul className="marketing-check-list">
                {[
                  "Identify likely issue types",
                  "Suggest a priority for review",
                  "Summarise visible observations",
                  "Recommend possible corrective actions",
                ].map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="marketing-ai-visual">
              <img src="/workspace-phone-cloud.png" alt="" className="marketing-phone-art" />
              <div className="marketing-ai-screen">
                <img
                  src="/demo/campusops-assistant.svg"
                  alt="Illustrative concept of an assistant interface; it does not show live Gemini analysis"
                  loading="lazy"
                />
              </div>
              <span className="marketing-image-caption">
                Concept illustration · no live analysis shown
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="for-businesses" className="zentivo-section marketing-business-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="For organisations"
            title="Give facility teams a shared view of the work."
            text="The administrator and maintenance workspaces demonstrate complaint review, staff assignments and calculated summaries using local illustrative records."
          />
          <div className="marketing-business-grid">
            <div className="marketing-business-cards">
              {[
                {
                  icon: ClipboardCheck,
                  title: "Review and prioritise",
                  text: "Search complaints, filter by status or priority, and keep updates reflected in the current workspace.",
                },
                {
                  icon: Users,
                  title: "Coordinate maintenance",
                  text: "Assign or reassign staff and follow linked task status in the maintenance workspace.",
                },
                {
                  icon: BarChart3,
                  title: "See calculated summaries",
                  text: "Overview and analytics values are calculated from the current illustrative records.",
                },
              ].map((item) => (
                <article className="zentivo-card marketing-info-card" key={item.title}>
                  <span className="feature-icon">
                    <item.icon className="h-6 w-6" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
              <p className="marketing-disclosure">
                <CircleDot aria-hidden="true" /> Changes persist in this browser only; this is not a
                shared production database.
              </p>
            </div>
            <div className="marketing-business-visual">
              <img src="/workspace-phone-blank.png" alt="" className="marketing-business-frame" />
              <div className="marketing-business-screen">
                <img
                  src="/demo/campusops-workspace.svg"
                  alt="Illustrative maintenance coordination interface preview"
                  loading="lazy"
                />
              </div>
              <span className="marketing-image-caption">
                Illustrative workspace · no live organisation data
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="accountability" className="zentivo-section marketing-accountability-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Maintenance accountability"
            title="Keep the original concern connected to its resolution."
            text="A clear handoff can help people understand what was reported, who is working on it and what evidence was recorded."
          />
          <div className="marketing-accountability-flow">
            {[
              "Complaint recorded",
              "Staff assigned",
              "Work updated",
              "Evidence noted",
              "History retained",
            ].map((step, index) => (
              <div className="marketing-accountability-step" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <p>{step}</p>
              </div>
            ))}
          </div>
          <p className="marketing-accountability-note">
            <ShieldCheck aria-hidden="true" /> Product principle: resolving a concern should not
            erase its original history.
          </p>
        </div>
      </section>

      <section id="about" className="zentivo-section marketing-about-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <SectionHeader
            eyebrow="Why CampusOps AI"
            title="Visibility, coordination and responsible feedback."
            text="The platform direction brings people who use public places together with the teams responsible for their upkeep."
          />
          <div className="marketing-reasons-grid">
            {reasons.map((item) => (
              <article className="zentivo-card marketing-info-card" key={item.label}>
                <span className="feature-icon">
                  <item.icon className="h-6 w-6" />
                </span>
                <h3>{item.label}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <div className="marketing-rating-principle">
            <ShieldCheck aria-hidden="true" />
            <p>
              <strong>Public feedback integrity is a product principle.</strong> Paid status should
              never change legitimate public ratings. Production safeguards for public data will
              need to be implemented with the future backend.
            </p>
          </div>
        </div>
      </section>

      <section id="faq" className="zentivo-section">
        <div className="mx-auto max-w-[62rem] px-5 sm:px-8 lg:px-10">
          <div className="faq-header">
            <h2>Questions about the current experience?</h2>
            <p>Here is what the working application includes today and what remains planned.</p>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <article
                key={faq.question}
                className={`faq-row ${openFaqIndex === index ? "faq-row-open" : ""}`}
              >
                <button
                  type="button"
                  className="faq-question"
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? -1 : index)}
                  aria-expanded={openFaqIndex === index}
                >
                  <span>{faq.question}</span>
                  <span className="faq-toggle" aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>
                {openFaqIndex === index && <p className="faq-answer">{faq.answer}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="zentivo-final-cta relative">
        <img
          className="final-cta-background"
          src="/zentivo-cta-sky.png"
          alt=""
          aria-hidden="true"
        />
        <div className="final-cta-inner marketing-final-cta-inner">
          <div className="final-cta-copy">
            <p className="marketing-eyebrow">Make the next step visible</p>
            <h2>Build Cleaner, More Accountable Public Spaces.</h2>
            <p>
              Explore how CampusOps AI connects people, planned intelligent issue analysis and
              maintenance teams.
            </p>
          </div>
          <div className="final-cta-actions">
            <a href="#explore-places" className="hero-primary">
              Explore CampusOps <ArrowUpRight className="hero-button-icon h-5 w-5" />
            </a>
            <Link to="/app" className="hero-secondary">
              <Play className="h-5 w-5" /> Try Live Demo
            </Link>
          </div>
          <div className="final-cta-device" aria-hidden="true">
            <img src="/anga-phone-hand-blank.png" alt="" className="hero-device-frame" />
            <span className="hero-device-screen">
              <span className="hero-phone-status">
                <span className="hero-phone-time">9:41</span>
                <span className="hero-phone-island" />
                <span className="hero-phone-indicators">
                  <Signal />
                  <Wifi />
                  <BatteryMedium />
                </span>
              </span>
              <img src="/demo/campusops-workspace.svg" alt="" className="final-cta-app-screen" />
            </span>
          </div>
        </div>
      </section>

      <footer className="zentivo-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand-block">
              <a href="#home" className="footer-brand" aria-label="CampusOps AI home">
                <img src="/playstore.png" alt="" />
                <span>CampusOps AI</span>
              </a>
              <p>Cleanliness intelligence and maintenance coordination for public places.</p>
            </div>
            <FooterColumn
              title="Explore"
              items={["Explore Places", "How It Works", "AI Intelligence"]}
            />
            <FooterColumn title="Platform" items={["For Businesses", "Accountability", "About"]} />
            <FooterColumn title="Get started" items={["Try Live Demo", "FAQ"]} />
          </div>
          <div className="footer-wordmark" aria-hidden="true">
            {["C", "O", "A", "I"].map((letter, index) => (
              <span key={`${letter}-${index}`} className="footer-wordmark-letter">
                {letter}
              </span>
            ))}
          </div>
          <div className="footer-bottom">
            <p>CampusOps AI</p>
            <p>Illustrative product experience · local sample records</p>
            <p>Built for cleaner public spaces</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
function LogoStrip() {
  return (
    <section className="logo-strip">
      <p className="text-center text-sm font-black text-muted-foreground">
        One product vision across the places people use every day
      </p>
      <div className="logo-marquee mt-6">
        <div className="logo-track">
          {[...logoStrip, ...logoStrip].map((item, index) => (
            <span key={`${item.label}-${index}`} className="logo-pill">
              <item.icon className="logo-pill-icon" />
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: string;
  text: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`section-header ${align === "left" ? "text-left" : "mx-auto text-center"}`}>
      <p className="text-sm font-black uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h2 className="mt-3 max-w-3xl text-4xl font-black leading-tight tracking-normal text-slate-950 sm:text-6xl">
        {title}
      </h2>
      <p className="mt-5 max-w-2xl text-base font-semibold leading-7 text-muted-foreground">
        {text}
      </p>
    </div>
  );
}

function HeroFloatCard({
  icon: Icon,
  title,
  text,
  className = "",
}: {
  icon: LucideIcon;
  title: string;
  text: string;
  className?: string;
}) {
  return (
    <article className={`hero-float-card ${className}`}>
      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-primary/10 text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-black">{title}</p>
        <p className="text-xs font-semibold text-muted-foreground">{text}</p>
      </div>
    </article>
  );
}

function FeatureCard({
  feature,
  compact = false,
  showcase = false,
  category = false,
}: {
  feature: FeatureCard;
  compact?: boolean;
  showcase?: boolean;
  category?: boolean;
}) {
  const Icon = feature.icon;
  return (
    <article
      className={`zentivo-card ${compact ? "compact" : ""} ${showcase ? "showcase" : ""} ${category ? "category-card" : ""}`}
    >
      <div className="feature-icon">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-5 text-xl font-black">{feature.title}</h3>
      <p className="mt-3 text-sm font-semibold leading-6 text-muted-foreground">{feature.text}</p>
    </article>
  );
}

function FooterColumn({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="footer-column">
      <p>{title}</p>
      <div>
        {items.map((item) => (
          <a key={item} href={footerHref(item)}>
            {item}
          </a>
        ))}
      </div>
    </div>
  );
}

function footerHref(item: string) {
  const links: Record<string, string> = {
    "Explore Places": "#explore-places",
    "How It Works": "#how-it-works",
    "AI Intelligence": "#ai-intelligence",
    "For Businesses": "#for-businesses",
    Accountability: "#accountability",
    About: "#about",
    "Try Live Demo": "/app",
    FAQ: "#faq",
  };
  return links[item] || "#faq";
}

function useLandingAnimations() {
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const context = gsap.context(() => {
      gsap.set(
        [
          ".zentivo-nav-wrap",
          ".hero-title",
          ".hero-subtitle",
          ".hero-actions",
          ".hero-device",
          ".hero-assistant-card",
        ],
        { autoAlpha: 0 },
      );

      const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
      hero
        .fromTo(
          ".zentivo-nav-wrap",
          { y: -24, scale: 0.985, filter: "blur(7px)" },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 1.2,
            ease: "power2.out",
          },
        )
        .fromTo(
          ".hero-title",
          { y: 34, scale: 0.88 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.78, ease: "back.out(1.18)" },
          "-=0.72",
        )
        .fromTo(
          ".hero-subtitle",
          { y: 24, scale: 0.94 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.62 },
          "-=0.36",
        )
        .fromTo(".hero-actions", { y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.26")
        .fromTo(
          ".hero-device",
          { y: 42, scale: 0.92 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.8 },
          "-=0.25",
        )
        .fromTo(
          ".hero-assistant-card",
          { y: 22, scale: 0.9 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.08 },
          "-=0.42",
        );

      gsap.to(".cloud-one", {
        x: 34,
        y: -10,
        duration: 10,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".cloud-two", {
        x: -28,
        y: 12,
        duration: 12,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
      gsap.to(".cloud-three", {
        x: 22,
        y: 16,
        duration: 11,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.fromTo(
        ".zentivo-hero .cloud-float-layer",
        { y: 0 },
        {
          y: () => -Math.min(260, window.innerHeight * 0.28),
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: ".zentivo-hero",
            start: "top top",
            end: "bottom top",
            // Lenis already smooths the scroll position. A timed scrub here added a second
            // ~1s interpolation that visibly caught up when scrolling back into the hero.
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".section-header").forEach((header) => {
        gsap.fromTo(
          header.children,
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: header, start: "top 84%" },
          },
        );
      });

      gsap.utils
        .toArray<HTMLElement>(
          ".zentivo-card, .step-card, .workspace-phone-visual, .growth-stat-card, .mentor-testimonial, .faq-row",
        )
        .forEach((card) => {
          gsap.fromTo(
            card,
            { autoAlpha: 0, y: 38, scale: 0.965 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.58,
              ease: "power3.out",
              scrollTrigger: { trigger: card, start: "top 88%" },
            },
          );
        });

      const testimonialCharacters = gsap.utils.toArray<HTMLElement>(".mentor-testimonial-char");
      if (testimonialCharacters.length > 0) {
        gsap.fromTo(
          testimonialCharacters,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.025,
            scrollTrigger: {
              trigger: ".mentor-testimonial blockquote",
              start: "top 82%",
              end: "bottom 42%",
              scrub: 0.7,
              invalidateOnRefresh: true,
            },
          },
        );
      }

      gsap.fromTo(
        ".workspace-copy > h2, .workspace-copy > p",
        { autoAlpha: 0, y: 34 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".workspace-copy",
            start: "top 86%",
            once: true,
          },
        },
      );

      gsap.set(".workspace-line", { autoAlpha: 0, x: -18, y: 34 });
      gsap.to(".workspace-line", {
        autoAlpha: 1,
        x: 0,
        y: 0,
        duration: 1,
        stagger: 0.7,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".workspace-list",
          start: "top 88%",
          end: "bottom 58%",
          scrub: 0.65,
          invalidateOnRefresh: true,
        },
      });

      gsap.fromTo(
        ".workflow-timeline-panel, .growth-reference",
        { autoAlpha: 0, y: 46, scale: 0.97 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.72,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: { trigger: ".workflow-timeline-panel", start: "top 85%" },
        },
      );

      gsap.utils.toArray<HTMLElement>(".growth-stat-value").forEach((value) => {
        const target = Number(value.dataset.counterTarget ?? 0);
        const suffix = value.dataset.counterSuffix ?? "";
        const counter = { value: 0 };

        value.textContent = `0${suffix}`;

        gsap.to(counter, {
          value: target,
          duration: 1.65,
          ease: "power2.out",
          onUpdate: () => {
            value.textContent = `${Math.round(counter.value)}${suffix}`;
          },
          onComplete: () => {
            value.textContent = `${target}${suffix}`;
          },
          scrollTrigger: {
            trigger: value.closest(".growth-stat-card") ?? value,
            start: "top 86%",
            once: true,
          },
        });
      });

      gsap.fromTo(
        ".workflow-path",
        { strokeDasharray: 1500, strokeDashoffset: 1500 },
        {
          strokeDashoffset: 0,
          duration: 1.35,
          ease: "power2.out",
          scrollTrigger: { trigger: ".workflow-timeline-panel", start: "top 78%" },
        },
      );

      const workflowStepTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".workflow-timeline-panel",
          start: "top 76%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".workflow-timeline-step").forEach((step, index) => {
        const number = step.querySelector(":scope > span");
        const copy = step.querySelector(":scope > div");
        const position = index * 0.28;

        workflowStepTimeline.fromTo(
          number,
          { autoAlpha: 0, y: 42, scale: 0.78, rotate: -4 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            rotate: 0,
            duration: 0.75,
            ease: "back.out(1.4)",
          },
          position,
        );
        workflowStepTimeline.fromTo(
          copy,
          { autoAlpha: 0, y: 30 },
          { autoAlpha: 1, y: 0, duration: 0.65, ease: "power3.out" },
          position + 0.12,
        );
      });

      gsap.to(".orbit-line", {
        rotate: 8,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      const finalCtaTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".zentivo-final-cta",
          start: "top 76%",
          toggleActions: "play none none reverse",
        },
      });

      finalCtaTimeline
        .fromTo(
          ".final-cta-copy h2",
          { autoAlpha: 0, y: 48, filter: "blur(7px)" },
          {
            autoAlpha: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 0.95,
            ease: "power3.out",
          },
        )
        .fromTo(
          ".final-cta-copy p",
          { autoAlpha: 0, y: 28 },
          { autoAlpha: 1, y: 0, duration: 0.75, ease: "power3.out" },
          "-=0.58",
        )
        .fromTo(
          ".final-cta-actions",
          { autoAlpha: 0, y: 30, scale: 0.98 },
          { autoAlpha: 1, y: 0, scale: 1, duration: 0.78, ease: "power3.out" },
          "-=0.5",
        )
        .fromTo(
          ".final-cta-device",
          { autoAlpha: 0, y: 118, scale: 0.9 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 1.15,
            ease: "power4.out",
          },
          "-=0.52",
        );

      gsap.fromTo(
        ".footer-top",
        {
          autoAlpha: 0,
          y: 58,
          scale: 0.9,
          transformOrigin: "center top",
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".footer-top",
            start: "top 96%",
            end: "top 72%",
            scrub: 0.8,
          },
        },
      );

      gsap.fromTo(
        ".footer-wordmark-letter",
        { autoAlpha: 0, yPercent: 115 },
        {
          autoAlpha: 1,
          yPercent: 0,
          duration: 1.15,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".footer-wordmark",
            start: "top 92%",
            end: "top 70%",
            toggleActions: "play none reverse none",
          },
        },
      );

      const footerFloatOffsets = [-10, -17, -8, -14];
      const footerFloatDurations = [2.55, 3.1, 2.35, 2.85];
      const footerFloatRotations = [-0.65, 0.8, -0.45, 0.6];

      gsap.utils.toArray<HTMLElement>(".footer-wordmark-letter").forEach((letter, index) => {
        gsap.to(letter, {
          y: footerFloatOffsets[index],
          rotate: footerFloatRotations[index],
          duration: footerFloatDurations[index],
          delay: index * 0.14,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          scrollTrigger: {
            trigger: ".footer-wordmark",
            start: "top bottom",
            end: "bottom top",
            toggleActions: "play pause resume pause",
          },
        });
      });
    });

    return () => context.revert();
  }, []);
}

type FeatureCard = {
  icon: LucideIcon;
  title: string;
  text: string;
};
