
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight, Menu, X, Mail, Phone, MessageCircle,
  Palette, PenTool, Camera, Layers, Sparkles, ChevronDown,
  Snowflake, Star
} from "lucide-react";

const LOGO = "https://ik.imagekit.io/74xswq0gzg/IMG-20261220-WA0015.jpg";

const PHOTOS = [
  "https://ik.imagekit.io/74xswq0gzg/IMG-20261220-WA0017.jpg",
  "https://ik.imagekit.io/74xswq0gzg/IMG-20261220-WA0016.jpg"
];

const WHATSAPP_MESSAGE = `Hello Creative Authority! 👋

I came across your portfolio and I'm interested in your creative services.

I'd love to discuss a project with you and learn more about how we can work together.

Please let me know how we can get started. Thank you!`;

const WHATSAPP_LINK = `https://wa.me/2348126968195?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const services = [
  {
    title: "Graphic Design",
    icon: Palette,
    text: "Creative visual designs that communicate your message and make your brand stand out."
  },
  {
    title: "Brand Identity",
    icon: PenTool,
    text: "Distinctive brand identities that give businesses a memorable and consistent presence."
  },
  {
    title: "Content Creation",
    icon: Camera,
    text: "Engaging content that connects with audiences and gives brands a stronger voice."
  },
  {
    title: "Creative Storytelling",
    icon: Layers,
    text: "Turning ideas and experiences into meaningful stories that inspire connection."
  }
];

const projects = [
  ["IMG-20261221-WA0029.jpg?updatedAt=1797818934843", "Creative Design 01", "Church & Ministry"],
  ["IMG-20261221-WA0040.jpg?updatedAt=1797818935328", "Creative Design 02", "Flyers & Events"],
  ["IMG-20261221-WA0003.jpg?updatedAt=1797818939266", "Creative Design 03", "Church & Ministry"],
  ["IMG-20261221-WA0004.jpg?updatedAt=1797818945692", "Creative Design 04", "Business & Promotions"],
  ["IMG-20261221-WA0005.jpg?updatedAt=1797818958344", "Creative Design 05", "Brand & Social Media"],
  ["IMG-20261221-WA0002.jpg?updatedAt=1797818961607", "Creative Design 06", "Other Designs"],
  ["IMG-20261221-WA0010.jpg?updatedAt=1797818975049", "Creative Design 07", "Other Designs"],
  ["IMG-20261221-WA0009.jpg?updatedAt=1797818982867", "Creative Design 08", "Other Designs"],
  ["IMG-20261221-WA0026.jpg?updatedAt=1797818984265", "Creative Design 09", "Other Designs"],
  ["IMG-20261221-WA0008.jpg?updatedAt=1797818986401", "Creative Design 10", "Other Designs"],
  ["IMG-20261221-WA0007.jpg?updatedAt=1797818986505", "Creative Design 11", "Other Designs"],
  ["IMG-20261221-WA0014.jpg?updatedAt=1797818987250", "Creative Design 12", "Other Designs"],
  ["IMG-20261221-WA0035.jpg?updatedAt=1797818993594", "Creative Design 13", "Other Designs"],
  ["IMG-20261221-WA0013.jpg?updatedAt=1797818995843", "Creative Design 14", "Other Designs"],
  ["IMG-20261221-WA0012.jpg?updatedAt=1797818996025", "Creative Design 15", "Other Designs"],
  ["IMG-20261221-WA0016.jpg?updatedAt=1797818997806", "Creative Design 16", "Other Designs"],
  ["IMG-20261221-WA0011.jpg?updatedAt=1797819000676", "Creative Design 17", "Other Designs"],
  ["IMG-20261221-WA0021.jpg?updatedAt=1797819000885", "Creative Design 18", "Other Designs"],
  ["IMG-20261221-WA0015.jpg?updatedAt=1797819010650", "Creative Design 19", "Other Designs"],
  ["IMG-20261221-WA0022.jpg?updatedAt=1797819013017", "Creative Design 20", "Other Designs"],
  ["IMG-20261221-WA0027.jpg?updatedAt=1797819024145", "Creative Design 21", "Other Designs"],
  ["IMG-20261221-WA0041.jpg?updatedAt=1797819024962", "Creative Design 22", "Other Designs"],
  ["IMG-20261221-WA0030.jpg?updatedAt=1797819024120", "Creative Design 23", "Other Designs"],
  ["IMG-20261221-WA0038.jpg?updatedAt=1797819031555", "Creative Design 24", "Other Designs"]
].map(([file, title, category]) => ({
  image: `https://ik.imagekit.io/74xswq0gzg/Creative%20Authority/${file}`,
  title,
  category
}));

const categories = [
  "All Works",
  "Flyers & Events",
  "Business & Promotions",
  "Church & Ministry",
  "Brand & Social Media",
  "Other Designs"
];

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 42, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* FULL WEBSITE CHRISTMAS ATMOSPHERE */

function ChristmasAtmosphere() {
  const snowflakes = Array.from({ length: 42 }, (_, i) => ({
    id: i,
    left: `${(i * 37) % 100}%`,
    delay: `${(i * 0.7) % 12}s`,
    duration: `${8 + (i % 9)}s`,
    size: `${3 + (i % 5)}px`
  }));

  return (
    <div className="christmas-atmosphere" aria-hidden="true">
      <div className="christmas-lights">
        {Array.from({ length: 32 }, (_, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.13}s` }} />
        ))}
      </div>

      <div className="christmas-snow">
        {snowflakes.map(flake => (
          <span
            key={flake.id}
            style={{
              left: flake.left,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              width: flake.size,
              height: flake.size
            }}
          />
        ))}
      </div>

      <div className="christmas-corner christmas-corner-left">✦</div>
      <div className="christmas-corner christmas-corner-right">❄</div>

      <div className="christmas-message">
        <span className="christmas-star">✦</span>
        <span>WISHING YOU ALL MERRY CHRISTMAS & HAPPY NEW YEAR IN ADVANCE</span>
        <span className="christmas-star">✦</span>
      </div>
    </div>
  );
}

/* HEADER */

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`header ${scrolled ? "scrolled" : ""}`}>
      <a href="#home" className="brand" onClick={closeMenu}>
        <img src={LOGO} alt="Creative Authority logo" />
        <span>CREATIVE <b>AUTHORITY.</b></span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>

      <nav className={`nav ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={closeMenu}>HOME</a>
        <a href="#about" onClick={closeMenu}>ABOUT</a>
        <a href="#services" onClick={closeMenu}>SERVICES</a>
        <a href="#portfolio" onClick={closeMenu}>OUR WORK</a>
        <a href="#contact" className="nav-cta" onClick={closeMenu}>
          LET'S TALK <ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  );
}

/* HERO SLIDER */

function Hero() {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide(prev => (prev + 1) % PHOTOS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero" id="home">
      <AnimatePresence mode="sync">
        <motion.div
          key={slide}
          className="hero-photo"
          style={{ backgroundImage: `url("${PHOTOS[slide]}")` }}
          initial={{ opacity: 0, scale: 1.09 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.3, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="hero-overlay" />

      <div className="hero-top">
        <img src={LOGO} alt="Creative Authority" className="hero-logo" />
        <span className="hero-index">
          0{slide + 1} <i>/ 02</i>
        </span>
      </div>

      <div className="hero-content">
        <motion.span
          className="eyebrow light"
          initial={{ opacity: 0, x: -45 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          THE CREATIVE EXPERIENCE
        </motion.span>

        <AnimatePresence mode="wait">
          <motion.div
            key={slide}
            initial={{ opacity: 0, y: 45, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1>
              {slide === 0 ? (
                <>I TURN <span>CREATIVITY</span><br />INTO AUTHORITY.</>
              ) : (
                <>YOUR VISION.<br /><span>MY CREATIVE</span><br />TOUCH.</>
              )}
            </h1>

            <p>
              Through content, design, and storytelling, I help brands
              and people stand out, speak with confidence, and build a
              presence that can't be ignored.
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="hero-actions">
          <a href="#portfolio" className="btn-green">
            EXPLORE MY WORK <ArrowUpRight size={18} />
          </a>
          <a href="#about" className="btn-outline">
            DISCOVER MY STORY
          </a>
        </div>
      </div>

      <motion.div
        className="hero-decoration"
        animate={{ rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      >
        <span>CREATIVE • BOLD • AUTHENTIC •</span>
      </motion.div>

      <motion.div
        className="hero-floating-note"
        animate={{ y: [0, -12, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Sparkles size={17} />
        <span>DESIGNED TO STAND OUT</span>
      </motion.div>

      <div className="hero-bottom">
        <div className="slider-controls">
          {PHOTOS.map((_, i) => (
            <button
              key={i}
              className={slide === i ? "dot active" : "dot"}
              onClick={() => setSlide(i)}
              aria-label={`Show slide ${i + 1}`}
            />
          ))}
        </div>

        <span>SCROLL TO EXPLORE</span>

        <motion.div
          animate={{ y: [0, 9, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={22} />
        </motion.div>
      </div>
    </section>
  );
}

/* MOVING TEXT */

function Marquee() {
  return (
    <>
      <div className="marquee">
        <motion.div
          className="marquee-track"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
        >
          {[1, 2, 3, 4].map(n => (
            <span key={n}>
              CREATIVITY <i>✳</i> DESIGN <i>✳</i> STORYTELLING <i>✳</i> AUTHORITY <i>✳</i>
            </span>
          ))}
        </motion.div>
      </div>

      <div className="christmas-marquee">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
        >
          {[1, 2, 3, 4].map(n => (
            <span key={n}>
              ✦ MERRY CHRISTMAS ✦ HAPPY NEW YEAR ✦ SEASON'S GREETINGS ✦
            </span>
          ))}
        </motion.div>
      </div>
    </>
  );
}

/* ABOUT */

function About() {
  return (
    <section className="about section-pad" id="about">
      <Reveal>
        <span className="eyebrow">01 / ABOUT CREATIVE AUTHORITY</span>
        <h2 className="section-heading">
          MORE THAN DESIGN.<br />
          <span>IT'S AN IDENTITY.</span>
        </h2>
      </Reveal>

      <div className="about-grid">
        <Reveal className="about-image-wrap">
          <div className="about-image">
            <img src={PHOTOS[1]} alt="Creative Authority portrait" />
          </div>

          <motion.div
            className="image-stamp"
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          >
            <span>CREATIVE • BOLD • AUTHENTIC •</span>
          </motion.div>
        </Reveal>

        <Reveal className="about-copy">
          <span className="green-label">HELLO, I'M CREATIVE AUTHORITY.</span>
          <h3>
            Every idea deserves a voice and every brand deserves to be remembered.
          </h3>

          <p>
            I'm Creative Authority. I turn creativity into authority.
            Through content, design, and storytelling, I help brands
            and people stand out, speak with confidence, and build a
            presence that can't be ignored.
          </p>

          <p>
            My approach combines imagination, strategy and meaningful
            visual communication to transform ordinary ideas into
            remarkable experiences.
          </p>

          <a href="#contact" className="text-link">
            LET'S CREATE SOMETHING MEANINGFUL <ArrowUpRight size={18} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* SERVICES */

function Services() {
  return (
    <section className="services section-pad" id="services">
      <Reveal>
        <span className="eyebrow light">02 / WHAT I DO</span>
        <h2 className="section-heading light-heading">
          IDEAS INTO<br />
          <span>VISUAL IMPACT.</span>
        </h2>
        <p className="section-intro">
          Creative solutions designed to give your brand a voice,
          personality and presence.
        </p>
      </Reveal>

      <div className="service-list">
        {services.map((service, i) => {
          const Icon = service.icon;

          return (
            <motion.div
              className="service-item"
              key={service.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ x: 8, scale: 1.01 }}
              transition={{ duration: 0.45 }}
            >
              <span className="service-number">0{i + 1}</span>
              <div className="service-icon"><Icon size={24} /></div>
              <div className="service-description">
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
              <ArrowUpRight className="service-arrow" size={24} />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* PORTFOLIO */

function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All Works");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredProjects = activeCategory === "All Works"
    ? projects
    : projects.filter(project => project.category === activeCategory);

  useEffect(() => {
    const close = e => {
      if (e.key === "Escape") setSelectedImage(null);
    };

    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <section className="portfolio section-pad" id="portfolio">
      <Reveal>
        <span className="eyebrow">03 / SELECTED CREATIVE WORK</span>

        <div className="portfolio-title">
          <h2 className="section-heading">
            OUR WORK.<br />
            <span>YOUR IMPRESSION.</span>
          </h2>
          <p>
            A collection of creative works, visual identities and
            designs crafted to make every idea stand out.
          </p>
        </div>
      </Reveal>

      <div className="portfolio-filters">
        {categories.map(category => (
          <button
            key={category}
            className={activeCategory === category ? "portfolio-filter active" : "portfolio-filter"}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div layout className="project-grid">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, i) => (
            <motion.button
              layout
              type="button"
              key={project.image}
              className="real-project-card"
              initial={{ opacity: 0, scale: 0.94, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.4, delay: (i % 6) * 0.035 }}
              onClick={() => setSelectedImage(project)}
              aria-label={`View ${project.title}`}
            >
              <div className="real-project-image">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="project-view">
                  VIEW PROJECT <ArrowUpRight size={19} />
                </div>
              </div>

              <div className="real-project-info">
                <div>
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                </div>
                <b>{String(i + 1).padStart(2, "0")}</b>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <p className="portfolio-note">
        EVERY DESIGN TELLS A STORY. EVERY PROJECT CREATES AN IMPRESSION.
      </p>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="portfolio-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close preview"
            >
              <X size={27} />
            </button>

            <motion.img
              src={selectedImage.image}
              alt={selectedImage.title}
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={e => e.stopPropagation()}
            />
            <p>{selectedImage.title}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* VISION AND MISSION */

function Philosophy() {
  return (
    <section className="philosophy section-pad">
      <Reveal>
        <span className="eyebrow light">04 / THE PURPOSE</span>
        <h2 className="section-heading light-heading">
          CREATIVITY IS THE BEGINNING.<br />
          <span>IMPACT IS THE GOAL.</span>
        </h2>
      </Reveal>

      <div className="philosophy-grid">
        <Reveal className="philosophy-card">
          <span>01 / OUR VISION</span>
          <Sparkles size={28} />
          <h3>THE VISION</h3>
          <p>
            To become a trusted creative force that inspires people
            to turn their ideas into influence, impact, and authority.
          </p>
        </Reveal>

        <Reveal className="philosophy-card">
          <span>02 / OUR MISSION</span>
          <ArrowUpRight size={28} />
          <h3>THE MISSION</h3>
          <p>
            To create bold content, powerful stories, and meaningful
            designs that help brands and individuals stand out,
            grow with confidence, and leave a lasting mark.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* CONTACT */

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function submit(e) {
    e.preventDefault();

    const message =
      `Hello Creative Authority!\nName: ${form.name}\nEmail: ${form.email}\nProject: ${form.message}`;

    window.open(
      `https://wa.me/2348126968195?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  }

  return (
    <section className="contact section-pad" id="contact">
      <Reveal>
        <span className="eyebrow">05 / LET'S CONNECT</span>
        <h2 className="contact-heading">
          HAVE AN IDEA?<br />
          <span>LET'S MAKE IT MATTER.</span>
        </h2>
        <p className="section-intro">
          Have a project in mind? Let's turn your ideas into something extraordinary.
        </p>
      </Reveal>

      <div className="contact-grid">
        <Reveal className="contact-details">
          <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
            <MessageCircle />
            <div><small>WHATSAPP</small><strong>08126968195</strong></div>
            <ArrowUpRight />
          </a>

          <a href="mailto:creativeauthority01@gmail.com">
            <Mail />
            <div><small>EMAIL</small><strong>creativeauthority01@gmail.com</strong></div>
            <ArrowUpRight />
          </a>

          <a href="tel:09155284556">
            <Phone />
            <div><small>PHONE</small><strong>09155284556</strong></div>
            <ArrowUpRight />
          </a>
        </Reveal>

        <Reveal>
          <form className="contact-form" onSubmit={submit}>
            <h3>LET'S TALK ABOUT YOUR PROJECT.</h3>

            <input
              placeholder="Your name"
              required
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
            />

            <input
              type="email"
              placeholder="Your email address"
              required
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />

            <textarea
              placeholder="Tell me about your project..."
              rows="5"
              required
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
            />

            <button type="submit" className="btn-green">
              SEND ENQUIRY <ArrowUpRight size={18} />
            </button>

            <small>Your enquiry will open in WhatsApp for you to send.</small>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

/* FOOTER */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <img src={LOGO} alt="Creative Authority logo" />

        <div>
          <h2>CREATIVITY<br /><span>WITH AUTHORITY.</span></h2>
          <p>Turning ideas into influence, impact and authority.</p>
        </div>

        <a href="#home" className="back-top">
          BACK TO TOP <ArrowUpRight size={18} />
        </a>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} CREATIVE AUTHORITY. ALL RIGHTS RESERVED.
        </span>
        <span>
          Developed by{" "}
          <a href="https://jomamedia.com.ng" target="_blank" rel="noreferrer">
            Joma’s Media
          </a>
        </span>
      </div>
    </footer>
  );
}

/* MAIN WEBSITE */

export default function App() {
  return (
    <div className="app-shell christmas-site">
      <ChristmasAtmosphere />
      <Header />

      <main className="main-content">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Portfolio />
        <Philosophy />
        <Contact />
        <Footer />
      </main>

      <motion.a
        href={WHATSAPP_LINK}
        className="floating-whatsapp"
        target="_blank"
        rel="noreferrer"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={23} />
      </motion.a>
    </div>
  );
}
