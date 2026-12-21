import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Plus,
  MapPin
} from "lucide-react";

import "../ServicePage.css";
import heroImage from "../../../../../assets/footcare1.jpg";

/*
|--------------------------------------------------------------------------
| IMAGES
|--------------------------------------------------------------------------
*/

const IMAGES = {
  hero: heroImage,
  doctor:
    "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85",
  walking:
    "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1000&q=85",
  recovery:
    "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85",
  consultation:
    "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1000&q=85",
  procedure:
    "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1000&q=85",
  facility:
    "https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1000&q=85"
};

/*
|--------------------------------------------------------------------------
| ANIMATION
|--------------------------------------------------------------------------
*/

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 45
  },
  visible: {
    opacity: 1,
    y: 0
  }
};

const viewport = {
  once: true,
  amount: 0.18
};

/*
|--------------------------------------------------------------------------
| CONTENT DATA
|--------------------------------------------------------------------------
*/

const patientGroups = [
  [
    "01",
    "Patients With Foot Concerns",
    "City miles add up. If you deal with ingrown toenails, thick nails, athlete’s foot, or stubborn nail fungus, a medical pedicure creates a safer path. We use sterile technique to prevent infection, trim in ways that protect the nail fold, and thin thickened nails to reduce pressure in shoes. If a problem points to a deeper cause—poor fit, gait issues, or skin breakdown—we can expand care into a comprehensive foot plan including orthotics, shoe guidance, or targeted medical therapy."
  ],
  [
    "02",
    "Older Patients",
    "Aging changes nails and skin. Nails thicken, heels crack, and flexibility drops, turning routine nail care into a fall risk. In our clinic, we handle trimming, thinning, and callus reduction with slow, precise technique and medical grade sterilization standards. We watch for early signs of pressure injury, adjust the plan to protect fragile skin, and focus on comfort that helps you stay active in daily life."
  ],
  [
    "03",
    "Immunocompromised Patients",
    "When immunity dips, minor cuts can turn into major complications. For people in chemo, with autoimmune diseases, or recovering from surgery, we follow infection-control protocols, use medical grade tools that meet sterilization standards, avoid shared soak systems, and screen for issues that require medical intervention instead of cosmetic cover."
  ]
];

const pricingPlans = [
  {
    tier: "Essential Medi Pedi",
    price: "$175",
    features: [
      "Full medical-grade dry pedicure",
      "Nail reduction + shaping with sterile instruments",
      "Callus smoothing and debridement",
      "Urea cream application + hydration",
      "Aftercare product recommendations"
    ],
    idealFor:
      "Patients who want routine medical grade foot care with a cosmetic finish."
  },
  {
    tier: "Advanced Medi Pedi",
    price: "$225",
    features: [
      "Includes Essential Medi-Pedi plus:",
      "Thickened/dystrophic nail reduction",
      "Extra time for significant callus or corns",
      "Antifungal shoe spray application"
    ],
    idealFor:
      "Patients with stubborn nail/callus issues or fungal concerns."
  }
];

const processSteps = [
  {
    title: "01. Consultation & Preparation",
    text: "Begins with a short conversation about health history and foot pain, followed by an initial assessment of nails, skin, and pressure patterns. Bring the shoes you wear most and remove nail polish beforehand so we can evaluate color and clarity."
  },
  {
    title: "02. The Waterless Procedure",
    text: "Sessions are waterless to reduce cross-contamination and swelling. We use medical grade tools for trimming, shaping, thinning thick nails, controlled callus reduction, and smoothing cracked heels. No anesthesia is needed; most visits take 30 to 45 minutes."
  },
  {
    title: "03. Results, Recovery & Aftercare",
    text: "Because we skip soaking, you see true shape and length immediately. Walk out with smoother skin, nails that sit flush, and less shoe friction. We’ll tailor a maintenance schedule and hygiene plan for home care."
  }
];

const faqItems = [
  {
    question: "Does a Medical Grade Pedicure include callus removal?",
    answer:
      "Yes, when safe. We reduce calluses in a controlled way to ease pressure and protect skin. If a lesion needs medical treatment, we’ll pivot your plan."
  },
  {
    question: "How often should I get a Medical Grade Pedicure?",
    answer:
      "Treatment frequency is customized based on individual foot health, lifestyle, and clinical needs, including nail growth patterns and underlying conditions when present."
  },
  {
    question: "Does a Medical Grade Pedicure include polish?",
    answer:
      "Optional. Many high-risk patients skip polish to monitor nail color and clarity. If you choose to have polish applied, please bring your own, as we do not stock nail polishes in the clinic. We’re happy to discuss the best timing and nail-friendly options to help protect your nail health."
  },
  {
    question: "Will my insurance cover a Medical Grade Pedicure?",
    answer:
      "Usually not. A medical pedicure is typically non-covered. If care shifts into medically necessary treatment for infection or other conditions, benefits may apply."
  },
  {
    question: "Can I use my FSA/HSA account for a Medical Grade Pedicure?",
    answer:
      "Often, when tied to a documented medical need. Bring plan details; we’ll provide the paperwork your administrator requires."
  }
];

const sectionNavItems = [
  { id: "medipedi-overview", label: "Overview" },
  { id: "medipedi-about", label: "What Is a Medi Pedi?" },
  { id: "medipedi-who", label: "Specialized Care" },
  { id: "medipedi-benefits", label: "Benefits" },
  { id: "medipedi-pricing", label: "Pricing" },
  { id: "medipedi-candidates", label: "Ideal Candidates" },
  { id: "medipedi-procedure", label: "Procedure & Results" },
  { id: "medipedi-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "medipedi-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function MedicalGradePedicurePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("medipedi-overview");

  const sectionNavRef = useRef(null);

  useEffect(() => {
    const sections = sectionNavItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visibleSections.length) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        root: null,
        rootMargin: "-25% 0px -60% 0px",
        threshold: 0
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const activeLink = sectionNavRef.current?.querySelector(
      `[data-section-id="${activeSection}"]`
    );

    if (!activeLink) return;

    activeLink.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "nearest"
    });
  }, [activeSection]);

  const handleSectionClick = (event, sectionId) => {
    event.preventDefault();

    const target = document.getElementById(sectionId);
    if (!target) return;

    setActiveSection(sectionId);

    const nav = document.querySelector(".service-section-nav");
    const siteHeader = document.querySelector(".site-header");

    const siteHeaderHeight = siteHeader?.getBoundingClientRect().height || 0;
    const navHeight = nav?.getBoundingClientRect().height || 0;

    const targetTop =
      target.getBoundingClientRect().top +
      window.scrollY -
      siteHeaderHeight -
      navHeight -
      12;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: "smooth"
    });

    window.history.replaceState(null, "", `#${sectionId}`);
  };

  return (
    <main className="service-page">
      {/* SECTION NAVIGATION */}
      <div className="service-section-nav">
        <nav
          className="service-section-nav-inner"
          aria-label="Medical grade pedicure page sections"
          ref={sectionNavRef}
        >
          {sectionNavItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-section-id={item.id}
              className={`service-section-nav-link ${
                activeSection === item.id ? "active" : ""
              }`}
              aria-current={activeSection === item.id ? "location" : undefined}
              onClick={(event) => handleSectionClick(event, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="service-hero" id="medipedi-overview">
        <div
          className="service-hero-bg"
          style={{
            backgroundImage: `url(${IMAGES.hero})`
          }}
        />

        <div className="service-hero-overlay" />

        <div className="service-container">
          <motion.div
            className="service-hero-content"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1]
            }}
          >
            <span className="eyebrow eyebrow-light">
              MEDICAL GRADE PEDICURE · FLORIDA, NYC
            </span>

            <h1 className="capitalize-text">Subway Miles, Sterile Files</h1>

            <p>
              New York asks a lot from your feet. Subways, stairs, long
              commutes—then a salon soak that shares water and tools with
              strangers? A medical grade pedicure gives the care those miles
              deserve in a sterile clinic setting without salon risk.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: AT Florida Foot Institute, Regenerative Foot and Ankle Medicine & WHAT IS IT?
      ===================================================== */}

      <section className="intro-section" id="medipedi-about">
        <div className="service-container">
          <motion.div
            className="intro-content"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
            transition={{
              duration: 0.8
            }}
          >
            <span className="eyebrow">
              MEDICAL GRADE PEDICURE AT Florida Foot Institute, Regenerative Foot and Ankle Medicine
            </span>

            <h2 className="capitalize-text">
              Assess, Diagnose, Then Treat.
            </h2>

            <p>
              Florida Foot Institute, Regenerative Foot and Ankle Medicine delivers a medical pedicure in Florida with the
              same mindset we bring to bunions, ingrown toenails, and nail
              fungus: assess, diagnose, then treat. Your appointment takes place
              in either our Midtown office or Downtown office, where the team
              addresses nail conditions, calluses, cracked heels, and skin
              concerns in a sterile environment. If a finding requires more than
              just grooming, we can route care within the same practice. One
              visit. One plan. Real foot care.
            </p>

            <a href="#medipedi-pricing" className="text-link">
              View Medi Pedi Pricing
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          WHAT IS A MEDICAL GRADE PEDICURE? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Clinical medical grade pedicure at Florida Foot Institute, Regenerative Foot and Ankle Medicine"
            initial={{
              opacity: 0,
              scale: 1.06
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={viewport}
            transition={{
              duration: 0.9
            }}
          />
        </div>

        <motion.div
          className="split-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
          transition={{
            duration: 0.8
          }}
        >
          <span className="eyebrow">WHAT IS A MEDI PEDI?</span>

          <h2 className="capitalize-text">
            What is a Medical Grade Pedicure?
          </h2>

          <p>
            A medical grade pedicure (often called a medi pedi) is nail and skin
            care provided in a clinical space by providers trained to recognize
            disease, manage infection risk, and protect skin integrity. No
            whirlpool tubs. No instrument shortcuts.
          </p>

          <p>
            Each session starts with an initial assessment: we review health
            history, medications, and circulation status, then examine nails,
            skin, and pressure points. From there, we shape and thin nails as
            needed, reduce calluses with control, treat corns that cause
            discomfort, and guide home care that supports overall health and
            day-to-day comfort.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          SPECIALIZED CARE GROUPS (BENEFITS GRID)
      ===================================================== */}

      <section className="benefits-section" id="medipedi-who">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">SPECIALIZED CARE</span>

            <h2 className="capitalize-text">
              Tailored for Your Foot Health Needs
            </h2>
          </motion.div>

          <div className="benefits-grid">
            {patientGroups.map(([number, title, text], index) => (
              <motion.div
                className="benefit-card"
                key={title}
                initial={{
                  opacity: 0,
                  y: 25
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={viewport}
                transition={{
                  duration: 0.5,
                  delay: index * 0.06
                }}
              >
                <span>{number}</span>
                <h3 className="capitalize-text">{title}</h3>
                <p>{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="medipedi-benefits">
        <motion.div
          className="editorial-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
          transition={{
            duration: 0.8
          }}
        >
          <span className="eyebrow">BENEFITS</span>

          <h2 className="capitalize-text">
            Medical Grade Pedicure Benefits
          </h2>

          <p>
            A medical grade pedicure supports comfort, shoe fit, and appearance
            while protecting skin and nails from avoidable infection. Many
            patients notice easier walking, fewer snags in socks, less pressure
            in closed-toe shoes, and a cleaner look that still respects nail
            health.
          </p>

          <p>
            Because the service happens in a medical practice, any red flags
            (sudden discoloration, a hidden ingrown, early fungal change) get
            real answers—not just polished over. In short: safer hygiene, better
            function, and a plan that fits New York life.
          </p>
        </motion.div>

        <motion.div
          className="editorial-image"
          initial={{
            opacity: 0,
            x: 50
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={viewport}
          transition={{
            duration: 0.8
          }}
        >
          <img
            src={IMAGES.walking}
            alt="Comfortable walking after a medical grade pedicure"
          />
        </motion.div>
      </section>

      {/* =====================================================
          PRICING (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="medipedi-pricing">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">PRICING</span>

            <h2 className="capitalize-text">Medical Pedicure Options</h2>

            <p>
              Medical grade pedicure costs vary based on factors such as nail
              thickness, callus workload, and any additional treatments. Most
              insurance plans treat a medical pedicure as non-covered aesthetic
              care, though related medical services may have benefits. Ask our
              team about FSA/HSA documentation and visit bundles.
            </p>
          </motion.div>

          <div className="options-grid">
            {pricingPlans.map((plan, index) => (
              <motion.article
                className="option-card"
                key={plan.tier}
                initial={{
                  opacity: 0,
                  y: 30
                }}
                whileInView={{
                  opacity: 1,
                  y: 0
                }}
                viewport={viewport}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08
                }}
              >
                <span>
                  {String(index + 1).padStart(2, "0")} · {plan.price}
                </span>

                <h3 className="capitalize-text">
                  {plan.tier} — {plan.price}
                </h3>

                <ul className="check-list" style={{ marginBottom: "20px" }}>
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span />
                      {feature}
                    </li>
                  ))}
                </ul>

                <p>
                  <strong>Ideal for:</strong> {plan.idealFor}
                </p>

                <a href="#consultation" className="text-link">
                  Book {plan.tier}
                  <ArrowRight size={16} />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          IDEAL CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="medipedi-candidates"
      >
        <motion.div
          className="editorial-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
          transition={{
            duration: 0.8
          }}
        >
          <span className="eyebrow">IDEAL CANDIDATES</span>

          <h2 className="capitalize-text">
            Medical Grade Pedicure Candidates
          </h2>

          <p>
            Medical pedicures are ideal for patients seeking a higher standard
            of foot care, including those with nail disorders, calluses, and
            preventative foot health needs. Patients with underlying conditions
            such as diabetes or circulatory concerns particularly benefit from
            the precision and sterile environment of doctor-supervised care.
          </p>

          <p>
            We may delay a session if you have an infection, an open wound, an
            active athlete’s foot flare, or severe vascular compromise. If
            trimming causes pain at home or you can’t reach your feet with
            confidence, this service makes day-to-day nails and skin upkeep far
            easier.
          </p>
        </motion.div>

        <motion.div
          className="editorial-image"
          initial={{
            opacity: 0,
            x: -50
          }}
          whileInView={{
            opacity: 1,
            x: 0
          }}
          viewport={viewport}
          transition={{
            duration: 0.8
          }}
        >
          <img
            src={IMAGES.consultation}
            alt="Doctor-supervised medical pedicure evaluation"
          />
        </motion.div>
      </section>

      {/* =====================================================
          PROCEDURE & RESULTS (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="medipedi-procedure">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">PROCEDURE &amp; RESULTS</span>

            <h2 className="capitalize-text">
              What to Expect at Your Appointment
            </h2>
          </motion.div>

          <div className="diagnosis-grid">
            {processSteps.map((step) => (
              <div key={step.title}>
                <h3 className="capitalize-text">{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE Florida Foot Institute, Regenerative Foot and Ankle Medicine? (RESULTS BANNER)
      ===================================================== */}

      <section className="results-section">
        <div
          className="results-bg"
          style={{
            backgroundImage: `url(${IMAGES.procedure})`
          }}
        />

        <div className="results-overlay" />

        <div className="service-container">
          <motion.div
            className="results-content"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">Florida Foot Institute, Regenerative Foot and Ankle Medicine · NEW YORK PODIATRISTS</span>

            <h2 className="capitalize-text">Why Choose Florida Foot Institute, Regenerative Foot and Ankle Medicine?</h2>

            <p>
              Salon speed can miss medical detail. Florida Foot Institute, Regenerative Foot and Ankle Medicine builds each
              medical grade pedicure around your health, your shoes, your
              routine, and your goals for comfort and appearance.
            </p>

            <p>
              A central Florida location, strict sterilization, and a NYC
              podiatry team that manages everything from foot pain to complex
              surgery mean you won’t bounce between providers. Education stays
              central, and your plan stays simple: evaluate, treat, prevent,
              repeat.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          CONSULTATION CTA
      ===================================================== */}

      <section className="consultation-section" id="consultation">
        <div className="consultation-bg">
          <img src={IMAGES.facility} alt="Florida Foot Institute, Regenerative Foot and Ankle Medicine clinic" />
        </div>

        <div className="consultation-overlay" />

        <motion.div
          className="consultation-content"
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={viewport}
          transition={{
            duration: 0.8
          }}
        >
          <span className="eyebrow eyebrow-light">
            SPORTS PODIATRIST NYC · FLORIDA
          </span>

          <h2 className="capitalize-text">
            Schedule Your Medical Grade Pedicure Consultation Today
          </h2>

          <p>
            Ready for safer foot care that respects how you live and walk in
            Florida? Book an appointment in our Midtown or Downtown office.
            We’ll assess, trim, and treat with a plan that keeps you
            moving—clean nails, calm skin, fewer flare-ups, and better days in
            your shoes.
          </p>

          <button className="gold-button" type="button">
            Book an Appointment
            <ArrowRight size={17} />
          </button>
        </motion.div>
      </section>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <section className="faq-section" id="medipedi-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">MEDICAL GRADE PEDICURE FAQ</span>

            <h2 className="capitalize-text">Frequently asked questions.</h2>
          </motion.div>

          <div className="faq-list">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                  key={item.question}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>

                    {isOpen ? <ChevronDown size={18} /> : <Plus size={18} />}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq-answer"
                        initial={{
                          height: 0,
                          opacity: 0
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1
                        }}
                        exit={{
                          height: 0,
                          opacity: 0
                        }}
                        transition={{
                          duration: 0.3
                        }}
                      >
                        <p>{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          LOCATIONS
      ===================================================== */}

      {/* <section className="locations-section" id="medipedi-locations">
        <div className="service-container">
          <motion.div
            className="locations-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">LOCATIONS</span>

            <h2 className="capitalize-text">Visit us in Florida.</h2>
          </motion.div>

          <div className="locations-grid">
            <div className="location-card">
              <div className="map-placeholder">
                <MapPin size={28} />
              </div>

              <div className="location-content">
                <span>DOWNTOWN</span>

                <h3 className="capitalize-text">Florida Foot Institute, Regenerative Foot and Ankle Medicine</h3>

                <p>Florida, New York, NY</p>

                <a href="#consultation">
                  Get Directions
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            <div className="location-card">
              <div className="map-placeholder">
                <MapPin size={28} />
              </div>

              <div className="location-content">
                <span>MIDTOWN</span>

                <h3 className="capitalize-text">Florida Foot Institute, Regenerative Foot and Ankle Medicine</h3>

                <p>Florida, New York, NY</p>

                <a href="#consultation">
                  Get Directions
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section> */}
    </main>
  );
}
