import React, { FormEvent, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ChevronRight,
  Clock3,
  Compass,
  Home,
  Mail,
  MapPin,
  Menu,
  Phone,
  Ruler,
  Sparkles,
  X,
} from "lucide-react";
import "./styles.css";

type FormState = {
  name: string;
  phone: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
};

const heroImage =
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=86";

const portfolio = [
  {
    title: "Penthouse Lounge",
    location: "Anna Nagar, Chennai",
    image:
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=82",
    category: "Residential",
  },
  {
    title: "Executive Villa",
    location: "ECR, Chennai",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=82",
    category: "Turnkey",
  },
  {
    title: "Signature Office",
    location: "Nungambakkam, Chennai",
    image:
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=82",
    category: "Commercial",
  },
];

const services = [
  {
    icon: Home,
    title: "Luxury Homes",
    copy: "Spatial planning, furniture, lighting, decor, and turnkey delivery for villas, bungalows, and apartments.",
  },
  {
    icon: Building2,
    title: "Commercial Interiors",
    copy: "Elegant offices, studios, salons, boutiques, and hospitality interiors designed for daily performance.",
  },
  {
    icon: Compass,
    title: "Design Consultancy",
    copy: "Concept boards, 3D direction, material palettes, execution drawings, and procurement guidance.",
  },
  {
    icon: Ruler,
    title: "Turnkey Execution",
    copy: "Civil work, modular production, site supervision, vendor coordination, and final styling under one team.",
  },
];

const materials = ["Italian marble", "Veneer panels", "Brass details", "Textured stone", "Fluted glass", "Ambient lighting"];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    projectType: "Residential",
    budget: "10L - 25L",
    message: "",
  });

  const whatsappText = useMemo(() => {
    return encodeURIComponent(
      `Hello Yash Interior, I want to discuss a ${form.projectType} project. Name: ${form.name || "Client"}. Budget: ${form.budget}.`
    );
  }, [form.budget, form.name, form.projectType]);

  function updateField(field: keyof FormState, value: string) {
    setSubmitted(false);
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Yash Interior home">
          <span>YI</span>
          <strong>Yash Interior</strong>
        </a>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Primary navigation">
          <a href="#portfolio" onClick={() => setMenuOpen(false)}>
            Portfolio
          </a>
          <a href="#services" onClick={() => setMenuOpen(false)}>
            Services
          </a>
          <a href="#process" onClick={() => setMenuOpen(false)}>
            Process
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
        <a className="header-action" href="#contact">
          Enquire <ChevronRight size={17} />
        </a>
        <button className="icon-button mobile-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section className="hero" id="home" style={{ backgroundImage: `linear-gradient(90deg, rgba(15, 18, 17, .76), rgba(15, 18, 17, .38)), url(${heroImage})` }}>
          <div className="hero-content">
            <p className="eyebrow">Luxury interior design and turnkey execution</p>
            <h1>Yash Interior</h1>
            <p className="hero-copy">
              Grand, elegant spaces shaped with measured planning, premium finishes, and calm project execution from first concept to final styling.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#contact">
                Start a Project <ArrowRight size={18} />
              </a>
              <a className="secondary-button" href="#portfolio">
                View Work
              </a>
            </div>
          </div>
          <div className="hero-panel" aria-label="Studio highlights">
            <div>
              <strong>12+</strong>
              <span>Years craft experience</span>
            </div>
            <div>
              <strong>95+</strong>
              <span>Homes and spaces delivered</span>
            </div>
            <div>
              <strong>360</strong>
              <span>Design to execution control</span>
            </div>
          </div>
        </section>

        <section className="intro section-band">
          <div className="section-heading">
            <p className="eyebrow">Studio direction</p>
            <h2>Rich interiors without visual noise.</h2>
          </div>
          <p>
            The design language uses warm contrast, natural surfaces, refined metal accents, layered lighting, and generous spacing. It feels premium because every element has a job: comfort, proportion, storage, atmosphere, and long-term maintenance.
          </p>
        </section>

        <section className="portfolio" id="portfolio">
          <div className="section-heading">
            <p className="eyebrow">Selected spaces</p>
            <h2>Designed for presence, built for everyday life.</h2>
          </div>
          <div className="project-grid">
            {portfolio.map((project) => (
              <article className="project-card" key={project.title}>
                <img src={project.image} alt={`${project.title} interior`} />
                <div className="project-info">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.location}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="services section-band" id="services">
          <div className="section-heading">
            <p className="eyebrow">What we handle</p>
            <h2>Complete interior services.</h2>
          </div>
          <div className="service-grid">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.title}>
                  <Icon size={28} />
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="craft">
          <div className="craft-media">
            <img src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1300&q=84" alt="Elegant interior material detailing" />
          </div>
          <div className="craft-copy">
            <p className="eyebrow">Material palette</p>
            <h2>Premium finishes chosen with discipline.</h2>
            <p>
              A rich interior does not need excess. It needs the right combinations: stone against wood, soft fabrics against precise metal, and lighting that gives depth after sunset.
            </p>
            <div className="material-list">
              {materials.map((material) => (
                <span key={material}>
                  <BadgeCheck size={16} /> {material}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="process section-band" id="process">
          <div className="section-heading">
            <p className="eyebrow">Method</p>
            <h2>A clear path from vision to handover.</h2>
          </div>
          <div className="timeline">
            {["Discovery and site study", "Concept, 3D and budget lock", "Production and site execution", "Styling, inspection and handover"].map((step, index) => (
              <div className="timeline-item" key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{step}</h3>
              </div>
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-copy">
            <p className="eyebrow">Project enquiry</p>
            <h2>Tell us about the space you want to transform.</h2>
            <p>
              Share the basics and the studio can shape the next discussion around scope, style direction, budget, and execution timeline.
            </p>
            <div className="contact-lines">
              <a href="tel:+919999999999">
                <Phone size={18} /> +91 99999 99999
              </a>
              <a href="mailto:hello@yashinterior.com">
                <Mail size={18} /> hello@yashinterior.com
              </a>
              <span>
                <MapPin size={18} /> Chennai, Tamil Nadu
              </span>
              <span>
                <Clock3 size={18} /> Mon - Sat, 10 AM - 7 PM
              </span>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              Name
              <input value={form.name} onChange={(event) => updateField("name", event.target.value)} required placeholder="Your full name" />
            </label>
            <label>
              Phone
              <input value={form.phone} onChange={(event) => updateField("phone", event.target.value)} required placeholder="+91" />
            </label>
            <label>
              Email
              <input type="email" value={form.email} onChange={(event) => updateField("email", event.target.value)} placeholder="name@example.com" />
            </label>
            <label>
              Project Type
              <select value={form.projectType} onChange={(event) => updateField("projectType", event.target.value)}>
                <option>Residential</option>
                <option>Commercial</option>
                <option>Turnkey</option>
                <option>Consultation</option>
              </select>
            </label>
            <label>
              Estimated Budget
              <select value={form.budget} onChange={(event) => updateField("budget", event.target.value)}>
                <option>10L - 25L</option>
                <option>25L - 50L</option>
                <option>50L - 1Cr</option>
                <option>1Cr+</option>
              </select>
            </label>
            <label className="full-field">
              Project Details
              <textarea value={form.message} onChange={(event) => updateField("message", event.target.value)} required placeholder="Location, room count, style preference, timeline..." />
            </label>
            <button className="primary-button full-field" type="submit">
              Send Enquiry <Sparkles size={18} />
            </button>
            <a className="whatsapp-link full-field" href={`https://wa.me/919999999999?text=${whatsappText}`} target="_blank" rel="noreferrer">
              Continue on WhatsApp
            </a>
            {submitted && <p className="success full-field">Thank you. Your enquiry is ready; connect the form to your preferred backend or email service for production delivery.</p>}
          </form>
        </section>
      </main>

      <footer>
        <strong>Yash Interior</strong>
        <span>Luxury interiors, furniture, and turnkey execution.</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
