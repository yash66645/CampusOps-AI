import { createFileRoute, Link } from "@tanstack/react-router";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  BatteryMedium,
  Bot,
  BriefcaseBusiness,
  CalendarClock,
  Car,
  Hammer,
  MapPin,
  MessageCircle,
  Play,
  Rocket,
  ShieldCheck,
  Signal,
  Sparkles,
  Users,
  Wifi,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useLayoutEffect, useState } from "react";
import defaultWorkerProfileImage from "@/assets/profile/construction-worker.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CampusOps AI | Campus operations, connected" },
      {
        name: "description",
        content:
          "CampusOps AI brings campus requests, facilities, events, and updates into one connected operations hub.",
      },
    ],
  }),
  component: Landing,
});

const navItems = ["Features", "Solutions", "Impact", "FAQ"];

const logoStrip: Array<{ label: string; icon: LucideIcon }> = [
  { label: "Facilities", icon: Wrench },
  { label: "Campus Safety", icon: ShieldCheck },
  { label: "Events", icon: CalendarClock },
  { label: "Room Scheduling", icon: MapPin },
  { label: "IT Support", icon: Bot },
  { label: "Dining", icon: Users },
  { label: "Transportation", icon: Car },
  { label: "Communications", icon: MessageCircle },
];

const framerHeroAssets = {
  bg: "https://framerusercontent.com/images/2wnaY86AQR4DAMdYqVvA8vPbGY.png?width=4800&height=3928",
  cloudOne:
    "https://framerusercontent.com/images/oY2Pf5qqEUWBgIBTFJAmISh4.png?width=1456&height=1520",
  cloudTwo:
    "https://framerusercontent.com/images/fzecrnrVdLntVeG2vqjM3xOZ8w.png?width=2008&height=1956",
  cloudRight:
    "https://framerusercontent.com/images/2HenEdlws5AbpQ9S9RRJ4xQvLc0.png?width=4923&height=4778",
};

const platformFeatures: FeatureCard[] = [
  {
    icon: Bot,
    title: "Campus AI Assistant",
    text: "Get quick answers, find the right campus service, and turn requests into clear next steps.",
  },
  {
    icon: MapPin,
    title: "Connected Requests",
    text: "Route facilities and service requests to the right team with useful location details.",
  },
  {
    icon: ShieldCheck,
    title: "Campus-wide Updates",
    text: "Keep students, staff, and operations teams up to date as work moves forward.",
  },
  {
    icon: BarChart3,
    title: "Clear Operations View",
    text: "Bring requests, schedules, ownership, and status into one easier-to-follow view.",
  },
];

const steps = [
  {
    number: "1",
    title: "Bring campus services together",
    text: "Give students and staff one clear place to find services, updates, and support.",
  },
  {
    number: "2",
    title: "Send requests to the right team",
    text: "Capture the location, details, and urgency so facilities and service teams know what needs attention.",
  },
  {
    number: "3",
    title: "Track work through completion",
    text: "Follow requests, events, and room needs from first update to the next step.",
  },
];

const workspaceItems = [
  {
    title: "Campus help, when you need it",
    text: "Ask the AI assistant about campus services and get clear guidance on what to do next.",
  },
  {
    title: "Requests with the right context",
    text: "Give campus teams the location, category, and details they need to respond.",
  },
  {
    title: "Simpler event coordination",
    text: "Keep event details, spaces, and operations tasks together as plans take shape.",
  },
  {
    title: "Updates everyone can follow",
    text: "Make service status and campus announcements easier for students and staff to find.",
  },
];

const categories: FeatureCard[] = [
  {
    icon: Wrench,
    title: "Facilities Requests",
    text: "Report campus maintenance needs with a location and clear details.",
  },
  {
    icon: Hammer,
    title: "Room Scheduling",
    text: "Find spaces and keep room requests connected to campus plans.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Campus Events",
    text: "Coordinate event details, spaces, and operational needs in one place.",
  },
  {
    icon: Users,
    title: "Student Services",
    text: "Help students find the campus services and support they need.",
  },
  {
    icon: CalendarClock,
    title: "Campus Updates",
    text: "Share useful announcements with students, staff, and campus teams.",
  },
  {
    icon: BadgeCheck,
    title: "AI Guidance",
    text: "Get help finding information and taking the next step on campus.",
  },
];

const impact = [
  {
    label: "Connected campus groups",
    value: "4",
    text: "Bring students, staff, service teams, and campus leaders into a shared view.",
    icon: BarChart3,
    wide: true,
  },
  {
    label: "One operations hub",
    value: "1",
    text: "Keep service requests, events, schedules, and updates together.",
    icon: Zap,
  },
  {
    label: "Core workflows",
    value: "3",
    text: "Connect campus services, requests, and updates in one experience.",
    icon: Rocket,
  },
];

const campusOpsVision =
  "A more connected campus starts with clear requests, helpful updates, and teams that can see what needs attention.";

const faqs = [
  {
    question: "What is CampusOps AI?",
    answer:
      "CampusOps AI is a campus operations hub for finding services, sharing updates, and coordinating facilities and event requests.",
  },
  {
    question: "What can I use it for?",
    answer:
      "Use it to find campus services, report a facilities issue, follow an update, or keep event and room details organized.",
  },
  {
    question: "Is my data secure?",
    answer:
      "CampusOps AI is designed to make campus requests and updates easier to follow. Your institution can set the services and information available to its community.",
  },
  {
    question: "Who is CampusOps AI for?",
    answer:
      "It is designed for students, staff, facilities teams, and campus administrators who need a clearer way to find or coordinate campus services.",
  },
  {
    question: "Can it help me find the right campus service?",
    answer:
      "The AI assistant can guide people toward relevant campus information and help them understand the next step.",
  },
];

function Landing() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [openWorkspaceIndex, setOpenWorkspaceIndex] = useState(0);

  useLandingAnimations();

  return (
    <main className="zentivo-landing min-h-screen overflow-hidden text-foreground">
      <section className="zentivo-hero relative min-h-screen overflow-hidden">
        <header className="zentivo-nav-wrap">
          <a href="/" className="zentivo-brand-pill" aria-label="CampusOps AI home">
            <img className="brand-mark" src="/playstore.png" alt="" />
            <span>CampusOps AI</span>
          </a>
          <nav className="zentivo-nav">
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-chip">
                {item}
              </a>
            ))}
          </nav>
          <a href="#solutions" className="nav-cta">
            <span className="button-label-roller">
              <span className="button-label-track">
                <span>Explore CampusOps</span>
                <span aria-hidden="true">Explore CampusOps</span>
              </span>
            </span>
            <ArrowUpRight className="nav-cta-arrow h-5 w-5" />
          </a>
        </header>

        <CloudLayer />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col items-center px-5 pb-0 pt-32 text-center sm:px-8 lg:px-10 lg:pt-44">
          <h1 className="hero-title max-w-4xl text-4xl font-normal leading-[0.98] tracking-normal text-slate-950 sm:text-5xl lg:text-[4.05rem]">
            A More Connected Campus Starts Here.
          </h1>
          <p className="hero-subtitle mt-5 max-w-3xl text-sm font-medium leading-6 text-slate-700/70 sm:text-base">
            CampusOps AI brings campus services, facilities requests, events, and updates together
            so students, staff, and operations teams can move work forward.
          </p>

          <div className="hero-actions mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#solutions" className="hero-primary">
              <span className="button-label-roller">
                <span className="button-label-track">
                  <span>Explore CampusOps</span>
                  <span aria-hidden="true">Explore CampusOps</span>
                </span>
              </span>
              <ArrowUpRight className="hero-button-icon h-5 w-5" />
            </a>
            <a href="#features" className="hero-secondary">
              <span className="ai-icon-wrap">
                <Sparkles className="hero-ai-icon h-6 w-6" />
              </span>
              <span className="button-label-roller">
                <span className="button-label-track">
                  <span>Explore Features</span>
                  <span aria-hidden="true">Explore Features</span>
                </span>
              </span>
            </a>
            <Link to="/app" className="hero-secondary" aria-label="Try Live Demo">
              <span className="ai-icon-wrap">
                <Play className="hero-ai-icon h-5 w-5" aria-hidden="true" />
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
            <div className="hero-assistant-card hero-voice-card">
              <div className="voice-bars" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <p className="text-sm font-bold text-slate-950">Campus help, powered by AI</p>
              <p className="mt-1 text-xs font-medium leading-5 text-slate-500">
                Ask a question and find the right campus service or next step.
              </p>
            </div>

            <div className="hero-device">
              <img
                src="/anga-phone-hand-blank.png"
                alt="CampusOps AI displayed in a phone held by hand"
                className="hero-device-frame"
              />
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

            <div className="hero-assistant-card hero-rag-card">
              <div className="hero-rag-header">
                <span className="hero-rag-back">
                  <ArrowLeft className="h-3.5 w-3.5" />
                </span>
                <span>AI Suggestions</span>
              </div>
              <div className="hero-rag-thread">
                <div className="hero-rag-row">
                  <span className="hero-rag-avatar">
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  <p>Facilities request received for the North Campus library.</p>
                </div>
                <div className="hero-rag-row">
                  <span className="hero-rag-avatar">
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  <p>The facilities team has the location and request details.</p>
                </div>
                <p className="hero-rag-user">Show me the latest update</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LogoStrip />

      <section id="features" className="zentivo-section">
        <div className="features-showcase mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="features-showcase-header section-header mx-auto text-center">
            <h2>One Campus Hub for Everyday Operations</h2>
            <p>
              Give students and staff a clearer way to find services, share requests, and follow
              what is happening across campus.
            </p>
          </div>

          <div className="features-showcase-grid mt-8">
            <div className="features-side-stack">
              {platformFeatures.slice(0, 2).map((feature) => (
                <FeatureCard key={feature.title} feature={feature} showcase />
              ))}
            </div>

            <div
              className="features-phone-panel"
              role="img"
              aria-label="CampusOps AI assistant displayed inside the mobile app"
            >
              <img src="/feature-phone-blank.png" alt="" className="features-phone-cloud-image" />
              <div className="features-phone-screen">
                <img
                  src="/demo/campusops-assistant.svg"
                  alt=""
                  className="features-phone-screen-image"
                />
              </div>
            </div>

            <div className="features-side-stack">
              {platformFeatures.slice(2).map((feature) => (
                <FeatureCard key={feature.title} feature={feature} showcase />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="solutions" className="zentivo-section">
        <div className="mx-auto max-w-[72rem] px-5 sm:px-8 lg:px-10">
          <div className="workflow-timeline-panel">
            <div className="workflow-timeline-copy">
              <h2>Move Campus Requests Forward</h2>
              <p>
                Connect a request with the right campus team, keep key details together, and make
                the next step easier to see.
              </p>
              <a href="#features" className="hero-primary">
                Explore Features
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="workflow-timeline-visual" aria-hidden="true">
              <svg viewBox="0 0 1240 430" preserveAspectRatio="none">
                <defs>
                  <linearGradient
                    id="workflowWaveGradient"
                    x1="0"
                    x2="1"
                    y1="0"
                    y2="0"
                    gradientUnits="objectBoundingBox"
                  >
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0" />
                    <stop offset="12%" stopColor="#2563eb" stopOpacity="0.16" />
                    <stop offset="24%" stopColor="#2563eb" stopOpacity="0.62" />
                    <stop offset="46%" stopColor="#2563eb" stopOpacity="0.98" />
                    <stop offset="76%" stopColor="#2563eb" stopOpacity="0.82" />
                    <stop offset="91%" stopColor="#b7ccff" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#b7ccff" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="workflowWaveShadowGradient"
                    x1="0"
                    x2="1"
                    y1="0"
                    y2="0"
                    gradientUnits="objectBoundingBox"
                  >
                    <stop offset="0%" stopColor="#dbe5ff" stopOpacity="0" />
                    <stop offset="16%" stopColor="#dbe5ff" stopOpacity="0.42" />
                    <stop offset="52%" stopColor="#b8ccff" stopOpacity="0.52" />
                    <stop offset="88%" stopColor="#dbe5ff" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#dbe5ff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  className="workflow-path-shadow"
                  d="M25 280 C150 350 270 332 372 224 C460 130 560 120 648 178 C725 230 780 230 852 188 C948 132 1006 70 1112 65 C1160 64 1204 82 1224 104"
                />
                <path
                  className="workflow-path"
                  d="M25 280 C150 350 270 332 372 224 C460 130 560 120 648 178 C725 230 780 230 852 188 C948 132 1006 70 1112 65 C1160 64 1204 82 1224 104"
                />
              </svg>
              <span className="timeline-node timeline-node-one" />
              <span className="timeline-node timeline-node-two" />
              <span className="timeline-node timeline-node-three" />
            </div>

            {steps.map((step) => (
              <article
                key={step.number}
                className={`workflow-timeline-step workflow-timeline-step-${step.number}`}
              >
                <span>{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="workspace" className="zentivo-section">
        <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-10">
          <div className="workspace-grid">
            <div className="workspace-copy">
              <h2>Your Campus Operations Workspace</h2>
              <p>
                Bring facilities requests, event details, campus updates, and AI guidance into one
                simple place for your campus community.
              </p>
              <div className="workspace-list">
                {workspaceItems.map((item, index) => {
                  const isOpen = openWorkspaceIndex === index;
                  const descriptionId = `workspace-description-${index}`;

                  return (
                    <article
                      key={item.title}
                      className={`workspace-line ${isOpen ? "is-open" : ""}`}
                    >
                      <h3>
                        <button
                          type="button"
                          className="workspace-line-trigger"
                          aria-expanded={isOpen}
                          aria-controls={descriptionId}
                          onClick={() => {
                            setOpenWorkspaceIndex(index);
                            window.setTimeout(() => ScrollTrigger.refresh(), 480);
                          }}
                        >
                          {item.title}
                        </button>
                      </h3>
                      <div
                        id={descriptionId}
                        className="workspace-line-description"
                        aria-hidden={!isOpen}
                      >
                        <div>
                          <p>{item.text}</p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
            <div className="workspace-phone-visual" aria-hidden="true">
              <img src="/workspace-phone-blank.png" alt="" className="workspace-phone-frame" />
              <div className="workspace-phone-screen-mask">
                <img
                  src="/demo/campusops-workspace.svg"
                  alt=""
                  className="workspace-phone-screen-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="zentivo-section categories-section">
        <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-10">
          <div className="categories-header">
            <h2>Built for the Everyday Needs of Campus</h2>
          </div>
          <div className="category-grid">
            {categories.map((feature) => (
              <FeatureCard key={feature.title} feature={feature} category />
            ))}
          </div>
        </div>
      </section>

      <section id="impact" className="zentivo-section">
        <div className="mx-auto max-w-[72rem] px-5 sm:px-8 lg:px-10">
          <div className="growth-reference">
            <div className="growth-reference-copy">
              <div>
                <h2>Keep Campus Teams in Sync</h2>
                <p>
                  Make it easier for students, staff, facilities teams, and campus leaders to find
                  information and coordinate the work that keeps campus moving.
                </p>
              </div>

              <div className="growth-reference-proof">
                <p>
                  <span>One connected campus workspace</span> for service requests, event planning,
                  room needs, and useful updates.
                </p>
                <div className="growth-users">
                  <div className="growth-avatars" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <img
                        key={index}
                        src={defaultWorkerProfileImage}
                        alt=""
                        style={{ objectPosition: `${45 + index * 4}% center` }}
                      />
                    ))}
                  </div>
                  <span>Designed for students, staff, and campus teams</span>
                </div>
              </div>
            </div>

            <div className="growth-reference-stats">
              {impact.map((item) => (
                <article
                  key={item.label}
                  className={`growth-stat-card ${item.wide ? "growth-stat-card-wide" : ""}`}
                >
                  <div className="growth-stat-label">
                    <span>
                      <item.icon className="h-4 w-4" />
                    </span>
                    {item.label}
                  </div>
                  <p
                    className="growth-stat-value"
                    data-counter-target={Number.parseInt(item.value, 10)}
                    data-counter-suffix={item.value.replace(/\d/g, "")}
                    aria-label={item.value}
                  >
                    {item.value}
                  </p>
                  <p className="growth-stat-text">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="zentivo-section reviews-section">
        <div className="mx-auto max-w-[76rem] px-5 sm:px-8 lg:px-10">
          <article className="mentor-testimonial">
            <blockquote aria-label={campusOpsVision}>
              <span className="mentor-testimonial-animated-copy" aria-hidden="true">
                {Array.from(campusOpsVision).map((character, index) =>
                  character === " " ? (
                    " "
                  ) : (
                    <span className="mentor-testimonial-char" key={`${character}-${index}`}>
                      {character}
                    </span>
                  ),
                )}
              </span>
            </blockquote>

            <div className="mentor-testimonial-author">
              <div className="mentor-testimonial-avatar">
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p>CampusOps AI</p>
                <span>Our vision for campus operations</span>
              </div>
            </div>

            <div className="mentor-testimonial-pagination" aria-hidden="true">
              <span />
              <span className="is-active" />
              <span />
            </div>
          </article>
        </div>
      </section>

      <section id="faq" className="zentivo-section">
        <div className="mx-auto max-w-[62rem] px-5 sm:px-8 lg:px-10">
          <div className="faq-header">
            <h2>Everything You Need to Know</h2>
            <p>
              Learn how CampusOps AI can help your campus community find services, coordinate work,
              and stay informed.
            </p>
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
        <div className="final-cta-inner">
          <div className="final-cta-copy">
            <h2>Ready for a More Connected Campus?</h2>
            <p>
              Bring campus services, facilities requests, events, and updates into one clear
              operations experience with CampusOps AI.
            </p>
          </div>

          <div className="final-cta-actions">
            <a href="#solutions" className="hero-primary">
              Explore the Workflow
              <ArrowUpRight className="hero-button-icon h-5 w-5" />
            </a>
            <a href="#features" className="hero-secondary">
              <span className="ai-icon-wrap">
                <Sparkles className="hero-ai-icon h-6 w-6" />
              </span>
              Explore Features
            </a>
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
              <img src="/demo/campusops-assistant.svg" alt="" className="final-cta-app-screen" />
            </span>
          </div>
        </div>
      </section>

      <footer className="zentivo-footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand-block">
              <a href="/" className="footer-brand" aria-label="CampusOps AI home">
                <img src="/playstore.png" alt="" />
                <span>CampusOps AI</span>
              </a>
              <p>
                A more connected way to find campus services, coordinate operations, and keep your
                community informed.
              </p>
            </div>
            <FooterColumn
              title="Product"
              items={["Features", "Solutions", "Facilities", "Events"]}
            />
            <FooterColumn title="Resources" items={["AI Assistant", "Trust", "Safety", "FAQ"]} />
            <FooterColumn title="Company" items={["About", "Impact", "Contact", "FAQ"]} />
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
            <p>Campus operations, connected</p>
            <p>Built for campus communities</p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function CloudLayer() {
  return (
    <div className="cloud-layer" aria-hidden="true">
      <img className="hero-bg-image" src={framerHeroAssets.bg} alt="" />
      <div className="cloud-float-layer">
        <img className="cloud cloud-one" src={framerHeroAssets.cloudOne} alt="" />
        <img className="cloud cloud-two" src={framerHeroAssets.cloudTwo} alt="" />
        <img className="cloud cloud-three" src={framerHeroAssets.cloudRight} alt="" />
        <img className="cloud cloud-four" src={framerHeroAssets.cloudTwo} alt="" />
      </div>
    </div>
  );
}

function LogoStrip() {
  return (
    <section className="logo-strip">
      <p className="text-center text-sm font-black text-muted-foreground">
        Campus services and teams, connected in one place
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
    Features: "#features",
    Solutions: "#solutions",
    Facilities: "#categories",
    Events: "#categories",
    "AI Assistant": "#features",
    Trust: "#features",
    Safety: "#faq",
    FAQ: "#faq",
    About: "#impact",
    Impact: "#impact",
    Contact: "#faq",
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
