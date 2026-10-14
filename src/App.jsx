import { useState } from "react";
import {
  GraduationCap,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  CalendarDays,
  MessageSquareText,
  LayoutDashboard,
  CheckCircle2,
  Clock3,
  Users,
  ShieldCheck,
  Sparkles,
  Menu,
  X,
  ChevronDown,
  Zap,
} from "lucide-react";
import "./App.css";

const services = [
  {
    icon: MessageSquareText,
    title: "Smart Service Requests",
    description:
      "Submit university requests and track their progress from one place.",
    color: "purple",
  },
  {
    icon: CalendarDays,
    title: "Appointment Booking",
    description:
      "Schedule appointments with faculty and manage your university calendar.",
    color: "blue",
  },
  {
    icon: BrainCircuit,
    title: "AI Campus Assistant",
    description:
      "Get guided help finding campus services and preparing requests.",
    color: "mint",
  },
  {
    icon: LayoutDashboard,
    title: "Smart Dashboard",
    description:
      "View request updates, appointments, and campus activities together.",
    color: "orange",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose a service",
    description: "Find the university service you need.",
  },
  {
    number: "02",
    title: "Submit your request",
    description: "Share your information through a simple digital form.",
  },
  {
    number: "03",
    title: "Track your progress",
    description: "Follow your request and check its latest status.",
  },
];

const faqs = [
  {
    question: "What is UniFlow AI?",
    answer:
      "UniFlow AI is a university service platform designed to bring service requests, appointments, and AI-assisted guidance into one place.",
  },
  {
    question: "Who can use the platform?",
    answer:
      "The platform is being designed for students, faculty members, and university administrators.",
  },
  {
    question: "Can I track my service requests?",
    answer:
      "Request tracking is a planned core feature. Real tracking will work after we connect the backend and database.",
  },
  {
    question: "Does the AI assistant work already?",
    answer:
      "The AI section is currently a design preview. We will connect a real AI service through the backend in a later development step.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="app-shell">
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-icon">
            <GraduationCap size={25} />
          </span>
          <span>
            UniFlow<span className="brand-ai"> AI</span>
            <small>SMART CAMPUS PLATFORM</small>
          </span>
        </a>

        <button
          className="mobile-menu-button"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#how-it-works" onClick={closeMenu}>How it works</a>
          <a href="#faq" onClick={closeMenu}>FAQ</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="#services" onClick={closeMenu}>
            Explore platform <ArrowUpRight size={16} />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="announcement">
              <Sparkles size={15} />
              A smarter way to experience campus
            </div>

            <h1>
              Your campus.
              <br />
              <span>One connected</span>
              <br />
              experience.
            </h1>

            <p className="hero-description">
              Meet UniFlow AI — a smarter way to access university services,
              manage requests, book appointments, and discover campus support
              in one seamless platform.
            </p>

            <div className="hero-actions">
              <a className="button-primary" href="#services">
                Explore services <ArrowRight size={18} />
              </a>
              <a className="button-secondary" href="#how-it-works">
                See how it works
              </a>
            </div>

            <div className="hero-trust">
              <ShieldCheck size={19} />
              Designed for a more connected campus
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-glow" />

            <div className="dashboard-card">
              <div className="dashboard-top">
                <div>
                  <span className="eyebrow">YOUR CAMPUS</span>
                  <h3>Welcome back!</h3>
                  <p>Here is your activity overview.</p>
                </div>
                <span className="avatar">U</span>
              </div>

              <div className="dashboard-stats">
                <div className="stat-box">
                  <span className="stat-icon lavender">
                    <MessageSquareText size={19} />
                  </span>
                  <span className="stat-label">My requests</span>
                  <strong>03</strong>
                  <small>Request overview</small>
                </div>

                <div className="stat-box">
                  <span className="stat-icon sky">
                    <CalendarDays size={19} />
                  </span>
                  <span className="stat-label">Appointments</span>
                  <strong>02</strong>
                  <small>Schedule overview</small>
                </div>
              </div>

              <div className="activity-heading">
                <strong>Recent activity</strong>
                <span>DEMO PREVIEW</span>
              </div>

              <div className="activity-item">
                <span className="activity-icon lavender">
                  <MessageSquareText size={18} />
                </span>
                <div className="activity-content">
                  <strong>Academic service request</strong>
                  <small>Demo request UF-1001</small>
                </div>
                <span className="status pending">Pending</span>
              </div>

              <div className="activity-item">
                <span className="activity-icon mint">
                  <CalendarDays size={18} />
                </span>
                <div className="activity-content">
                  <strong>Faculty appointment</strong>
                  <small>Demo schedule</small>
                </div>
                <span className="status confirmed">Planned</span>
              </div>
            </div>

            <div className="floating-card ai-floating">
              <span className="floating-icon">
                <BrainCircuit size={21} />
              </span>
              <div>
                <strong>AI Campus Assistant</strong>
                <small>Guided campus support</small>
              </div>
              <span className="online-dot" />
            </div>

            <div className="floating-card support-floating">
              <CheckCircle2 className="support-check" size={22} />
              <div>
                <strong>One connected campus</strong>
                <small>Services in one place</small>
              </div>
            </div>
          </div>
        </section>

        <section className="benefit-strip">
          <div><Zap size={19} /> Less paperwork</div>
          <div><Clock3 size={19} /> Clearer updates</div>
          <div><Users size={19} /> Connected services</div>
          <div><BrainCircuit size={19} /> AI-assisted support</div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-heading">
            <span className="section-label">WHAT YOU CAN DO</span>
            <h2>Campus services, <span>reimagined.</span></h2>
            <p>
              Everything you need to navigate university services, thoughtfully
              organized in one digital space.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article className="service-card" key={service.title}>
                  <div className={`service-icon ${service.color}`}>
                    <Icon size={24} />
                  </div>
                  <span className="service-tag">CAMPUS SERVICE</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <a href="#contact" className="service-link">
                    Learn more <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        <section className="ai-section">
          <div className="ai-orb">
            <div className="orb-ring ring-one" />
            <div className="orb-ring ring-two" />
            <div className="orb-core">
              <BrainCircuit size={54} />
            </div>
            <span className="orb-spark spark-one">
              <Sparkles size={19} />
            </span>
            <span className="orb-spark spark-two">
              <Zap size={18} />
            </span>
          </div>

          <div className="ai-copy">
            <span className="section-label">SMARTER CAMPUS SUPPORT</span>
            <h2>Meet your campus AI assistant.</h2>
            <p>
              Discover university services, organize request descriptions,
              and find the right next step with guided AI assistance.
            </p>

            <ul>
              <li><CheckCircle2 size={18} /> Guided service discovery</li>
              <li><CheckCircle2 size={18} /> AI-assisted request descriptions</li>
              <li><CheckCircle2 size={18} /> Helpful, approved campus information</li>
            </ul>

            <a className="button-primary" href="#how-it-works">
              Discover the experience <ArrowRight size={18} />
            </a>
          </div>
        </section>

        <section className="section process-section" id="how-it-works">
          <div className="section-heading">
            <span className="section-label">SIMPLE BY DESIGN</span>
            <h2>Three steps. <span>Less hassle.</span></h2>
            <p>
              A straightforward journey from your first request to the latest update.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section section" id="faq">
          <div className="faq-intro">
            <span className="section-label">GOT QUESTIONS?</span>
            <h2>Good to know.</h2>
            <p>Some quick answers about the UniFlow AI platform.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className="faq-item" key={faq.question}>
                <button
                  className="faq-question"
                  aria-expanded={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                >
                  {faq.question}
                  <ChevronDown
                    size={19}
                    className={openFaq === index ? "chevron rotated" : "chevron"}
                  />
                </button>

                {openFaq === index && (
                  <p className="faq-answer">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="cta-section" id="contact">
          <div className="cta-spark"><Sparkles size={23} /></div>
          <span className="section-label">THE FUTURE OF CAMPUS SERVICES</span>
          <h2>Make campus life flow.</h2>
          <p>
            One platform. Connected services. A smarter university experience.
          </p>
          <a className="button-light" href="mailto:hello@uniflowai.example">
            Get in touch <ArrowRight size={18} />
          </a>
          <small className="demo-note">
            Student project prototype · Demonstration content only
          </small>
        </section>
      </main>

      <footer className="footer">
        <a href="#home" className="brand footer-brand">
          <span className="brand-icon"><GraduationCap size={23} /></span>
          <span>
            UniFlow<span className="brand-ai"> AI</span>
            <small>SMART CAMPUS PLATFORM</small>
          </span>
        </a>
        <p>Designed to make university services feel effortless.</p>
        <span className="copyright">
          © {new Date().getFullYear()} UniFlow AI · Academic project
        </span>
      </footer>
    </div>
  );
}

export default App;