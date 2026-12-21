import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Plus,
  MapPin
} from "lucide-react";

import "../ServicePage.css";

/*
|--------------------------------------------------------------------------
| IMAGE PLACEHOLDERS
|--------------------------------------------------------------------------
| Replace these with your actual image imports later.
*/

import heroImage from "../../../../../assets/footcare1.jpg";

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

const causeItems = [
  "Overly tight or narrow shoes",
  "Genetic predisposition",
  "Improperly healed injury",
  "Age",
  "Medical conditions"
];

const benefitItems = [
  [
    "01",
    "Fewer Incisions",
    "Fewer incisions for a quicker and less risky recovery."
  ],
  [
    "02",
    "Aesthetically Pleasing Results",
    "Tiny incisions leave less scarring for a cleaner, more natural appearance."
  ],
  [
    "03",
    "Minimal Discomfort",
    "Designed to minimize discomfort and disruption as the foot heals."
  ],
  [
    "04",
    "Permanent Correction",
    "A one-time procedure that permanently corrects bunions."
  ]
];

const recoveryTimeline = [
  {
    period: "0–2 Weeks",
    detail:
      "Partial weight bearing to your heel and keep it elevated whenever possible. No extensive activity."
  },
  {
    period: "2–4 Weeks",
    detail: "Full weight bearing and return to light activity."
  },
  {
    period: "4–6 Weeks",
    detail: "Most patients can return to wearing tennis shoes at this point."
  },
  {
    period: "6–12 Weeks",
    detail:
      "Progressively higher impact activity allowed, such as biking or jogging."
  },
  {
    period: "12+ Weeks",
    detail: "Return to daily routine as comfort allows."
  }
];

const faqItems = [
  {
    question:
      "Is Minimally Invasive Bunion Surgery more common than traditional Bunion Surgery?",
    answer:
      "While minimally invasive bunion surgery is not more common than traditional bunion surgery, it is quickly gaining in popularity for its benefits over the traditional methods."
  },
  {
    question:
      "What is the downtime after Minimally Invasive Bunion Surgery?",
    answer:
      "We recommend staying off your foot for at least four to six weeks after surgery before gradually returning to more intensive activities, such as long walks or biking. After twelve weeks, most patients will be ready to return to their regular daily routine."
  },
  {
    question:
      "What are the risks associated with Minimally Invasive Bunion Surgery?",
    answer:
      "Like other surgeries, minimally invasive bunion surgery can cause residual pain and discomfort during the recovery process. Additional risks are uncommon, but overcorrection, infection, and the eventual return of the bunion are possible."
  },
  {
    question: "Is there a permanent solution to bunions?",
    answer:
      "Yes, surgery. Unfortunately, toe spacers and shoe inserts can provide temporary relief and alleviate some pain, but the only permanent solution to correct a bunion is to have it surgically repaired."
  },
  {
    question: "What happens if bunions go untreated?",
    answer:
      "Untreated bunions can cause severe pain over time and can even lead to permanent deformities in the foot."
  },
  {
    question: "How much does Minimally Invasive Bunion Surgery cost?",
    answer:
      "Minimally invasive bunion surgery is typically covered by most commercial insurance plans. Contact our office, and our surgical coordinator will assist in verifying your insurance benefits, determining any potential out-of-pocket expenses, and coordinating your surgery."
  }
];

const sectionNavItems = [
  { id: "mibs-overview", label: "Overview" },
  { id: "mibs-about", label: "About" },
  { id: "mibs-bunions", label: "What Are Bunions" },
  { id: "mibs-causes", label: "Causes" },
  { id: "mibs-benefits", label: "Benefits" },
  { id: "mibs-candidates", label: "Candidates" },
  { id: "mibs-preparation", label: "Preparation" },
  { id: "mibs-procedure", label: "Procedure" },
  { id: "mibs-recovery", label: "Recovery" },
  { id: "mibs-why-gotham", label: "Why Gotham" },
  { id: "consultation", label: "Consultation" },
  { id: "mibs-faq", label: "FAQs" },
  { id: "mibs-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function MinimallyInvasiveBunionSurgeryPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("mibs-overview");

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
          aria-label="Minimally invasive bunion surgery page sections"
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

      <section className="service-hero" id="mibs-overview">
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
              IN MIDTOWN AND DOWNTOWN FLORIDA, NYC
            </span>

            <h1 className="capitalize-text">
              Minimally Invasive Bunion Surgery
            </h1>

            <p>
              Regain freedom from foot pain. With minimally invasive bunion
              surgery, NYC patients can regain their comfort and experience less
              scarring than with an invasive procedure.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: Florida Foot Institute, Regenerative Foot and Ankle Medicine
      ===================================================== */}

      <section className="intro-section" id="mibs-about">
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
              MINIMALLY INVASIVE BUNION SURGERY AT Florida Foot Institute, Regenerative Foot and Ankle Medicine
            </span>

            <h2 className="capitalize-text">
              Reclaim Your Independence From Foot Pain
            </h2>

            <p>
              Located in Florida, NYC, Florida Foot Institute, Regenerative Foot and Ankle Medicine is dedicated to helping
              you reclaim your independence from foot pain and bunions.
            </p>

            <p>
              To provide the best care possible, we offer minimally invasive
              bunion surgery to minimize risks and discomfort during healing.
            </p>

            <a href="#mibs-procedure" className="text-link">
              Learn About the Procedure
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          WHAT ARE BUNIONS? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="mibs-bunions">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist evaluating bunions"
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
          <span className="eyebrow">UNDERSTANDING THE CONDITION</span>

          <h2 className="capitalize-text">What Are Bunions?</h2>

          <p>
            Bunions, or hallux valgus, are painful, bony bumps that appear
            around the first joint of the big toe.
          </p>

          <p>
            When your foot undergoes any kind of stress or pressure, bunions can
            form as the bones shift and the joints become inflamed. This shift
            can cause severe discomfort and give your foot a “crooked”
            appearance as the bones in your foot shift.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          WHAT CAUSES BUNIONS? (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="mibs-causes">
        <motion.div
          className="center-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
          transition={{
            duration: 0.8
          }}
        >
          <span className="eyebrow">CAUSES</span>

          <h2 className="capitalize-text">What Causes Bunions?</h2>

          <p>Bunions can be caused by many things, including:</p>
        </motion.div>

        <div className="symptom-grid">
          {causeItems.map((item, index) => (
            <motion.div
              key={item}
              className="symptom-card"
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
              <span className="symptom-number">0{index + 1}</span>
              <h3 className="capitalize-text">{item}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          WHAT IS MINIMALLY INVASIVE BUNION SURGERY? (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section">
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
          <span className="eyebrow">OUR PREFERRED SURGICAL METHOD</span>

          <h2 className="capitalize-text">
            What Is Minimally Invasive Bunion Surgery?
          </h2>

          <p>
            At Florida Foot Institute, Regenerative Foot and Ankle Medicine in NYC minimally invasive bunion surgery, our
            preferred surgical method, is a modern alternative to traditional
            bunion surgery.
          </p>

          <p>
            It uses fewer incisions to permanently correct bunions, and the
            technique involves a shorter recovery time, fewer risks, and a more
            aesthetically pleasing result.
          </p>

          <a href="#mibs-benefits" className="text-link">
            Explore the Benefits
            <ArrowRight size={16} />
          </a>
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
            alt="Patient walking comfortably after bunion care"
          />
        </motion.div>
      </section>

      {/* =====================================================
          BENEFITS GRID
      ===================================================== */}

      <section className="benefits-section" id="mibs-benefits">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">BENEFITS</span>

            <h2 className="capitalize-text">
              Minimally Invasive Bunion Surgery Benefits
            </h2>
          </motion.div>

          <div className="benefits-grid">
            {benefitItems.map(([number, title, text], index) => (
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
          CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="mibs-candidates"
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
          <span className="eyebrow">CANDIDATES</span>

          <h2 className="capitalize-text">
            Minimally Invasive Bunion Surgery Candidates
          </h2>

          <p>
            Most healthy adults with moderate to severe bunion growth are good
            candidates for minimally invasive bunion surgery. Patients with any
            of the following should consult their doctor before getting
            minimally invasive bunion surgery:
          </p>

          <ul className="check-list">
            <li>
              <span />
              Pregnant or breastfeeding
            </li>
            <li>
              <span />
              Any kind of infections
            </li>
            <li>
              <span />
              Medical conditions that could interfere with surgical processes
            </li>
          </ul>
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
            alt="Patient consultation for minimally invasive bunion surgery"
          />
        </motion.div>
      </section>

      {/* =====================================================
          PREPARATION & PROCEDURE (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="mibs-preparation">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">PREPARATION &amp; PROCEDURE</span>

            <h2 className="capitalize-text">
              From Consultation to Surgical Correction
            </h2>
          </motion.div>

          <div className="diagnosis-grid">
            <div>
              <h3 className="capitalize-text">Consultation &amp; Preparation</h3>
              <p>
                During your consultation, x-rays will be taken of the affected
                foot to assess your eligibility and prepare a surgical plan for
                your minimally invasive bunion surgery. You will likely be
                advised to wear comfortable clothes, fast for 12 hours, and have
                transportation arranged for the date of your surgery.
              </p>
            </div>

            <div id="mibs-procedure">
              <h3 className="capitalize-text">The Procedure</h3>
              <p>
                The surgery will start with the administration of an anesthetic
                to put the patient to sleep, followed by cleaning the area
                around the bunion. Tiny incisions will then be made to allow
                medical instruments to access the affected area of the foot. The
                bunion will be corrected, and the incisions will be sutured
                before being wrapped for recovery.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">Duration</h3>
              <p>
                On average, minimally invasive bunion surgery takes less than an
                hour.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          RESULTS, RECOVERY & AFTERCARE
      ===================================================== */}

      <section className="recovery-section" id="mibs-recovery">
        <motion.div
          className="recovery-image"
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
            src={IMAGES.recovery}
            alt="Recovery timeline after minimally invasive bunion surgery"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">RESULTS, RECOVERY &amp; AFTERCARE</span>

          <h2 className="capitalize-text">Recovery Timeline</h2>

          <p>
            Results are immediately noticeable after surgery. Your big toe will
            be appropriately aligned, and there should no longer be a large bump
            where the bunion was. It can take up to six months for all swelling
            to dissipate and incisions to heal completely.
          </p>

          <div className="recovery-list">
            {recoveryTimeline.map((step) => (
              <div key={step.period}>
                <strong>{step.period}</strong>
                <span>{step.detail}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          WHY CHOOSE Florida Foot Institute, Regenerative Foot and Ankle Medicine? (RESULTS BANNER)
      ===================================================== */}

      <section className="results-section" id="mibs-why-gotham">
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
            <span className="eyebrow">EXCELLENCE IN PODIATRY</span>

            <h2 className="capitalize-text">Why Choose Florida Foot Institute, Regenerative Foot and Ankle Medicine?</h2>

            <p>
              Florida Foot Institute, Regenerative Foot and Ankle Medicine uses state-of-the-art facilities and advanced
              technologies to provide comfortable and practical solutions that
              improve your quality of life. We use modern techniques to correct
              modern ailments and are constantly researching ways to advance the
              scientific and medical advancements available to us. Our goal at
              Florida Foot Institute, Regenerative Foot and Ankle Medicine is to give you the best care possible.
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
            Florida Foot Institute, Regenerative Foot and Ankle Medicine · FLORIDA, NYC
          </span>

          <h2 className="capitalize-text">
            Schedule Your Consultation Today
          </h2>

          <p>
            Don’t let bunions take over your life with pain and discomfort.
            Schedule your minimally invasive bunion surgery consultation in New
            York City and Florida today with Florida Foot Institute, Regenerative Foot and Ankle Medicine and step into a
            world without foot pain.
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

      <section className="faq-section" id="mibs-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">
              MINIMALLY INVASIVE BUNION SURGERY FAQ
            </span>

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

      {/* <section className="locations-section" id="mibs-locations">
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
