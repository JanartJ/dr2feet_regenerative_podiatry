import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Plus,
  MapPin
} from "lucide-react";

import "./CryosurgeryPage.css";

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
  patient:
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85",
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

const fadeIn = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1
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

const benefitItems = [
  [
    "01",
    "Minimally Invasive Outpatient Procedure",
    "Performed through a tiny incision with no stitches required."
  ],
  [
    "02",
    "Minimal-to-No Downtime",
    "You can quickly return to regular shoe gear and activities."
  ],
  [
    "03",
    "Minimal Discomfort",
    "Anti-inflammatory medications may be taken if necessary. Bruising may occur which will resolve in one week."
  ],
  [
    "04",
    "High Success Rate & Low Risk",
    "Treatment time is short and there is a low risk of infection. We eliminate painful symptoms in 85% of our patients meaning most patients don’t experience the same preoperative symptoms of pain and irritation."
  ],
  [
    "05",
    "Can Be Repeated If Necessary",
    "Some patients may need a second procedure to resolve their symptoms 100%."
  ],
  [
    "06",
    "Cost-Effective",
    "This procedure is covered by most insurance companies."
  ],
  [
    "07",
    "No Stump Neuroma Formation",
    "Opting for surgery such as a Neurectomy should be the last resort for treatment of a neuroma. Removing the nerve has a 20% risk that a stump neuroma will form, which is one of the more serious and well-recognized complications of neuroma surgery. A stump neuroma may form when the remaining portion of the nerve regenerates and becomes embedded in postoperative scar tissue, causing significant hypersensitivity and pain."
  ]
];

const conservativeOptions = [
  "The use of shoes with a wide toe box and thick sole to prevent nerve irritation.",
  "Custom molded orthotics with neuroma-specific padding that can help offload pressure to the affected nerve.",
  "Padding and taping.",
  "Routine icing of the foot with a frozen bottle of water.",
  "Anti-inflammatory medications.",
  "Cortisone injections and/or physical therapy modalities such as electrical stimulation, ultrasound, and hydrotherapy to help reduce neuroma pain."
];

const faqItems = [
  {
    question: "How do I know if I need cryosurgery?",
    answer:
      "At Florida Foot Institute, Regenerative Foot and Ankle Medicine, conservative care is always recommended to treat neuromas. Conservative options include wearing shoes with a wide toe box and thick sole, custom molded orthotics with neuroma-specific padding, padding and taping, routine icing with a frozen bottle of water, anti-inflammatory medications, and cortisone injections and/or physical therapy modalities such as electrical stimulation, ultrasound, and hydrotherapy. Cryosurgery is recommended if you have attempted all of these conservative options and continue to experience pain and discomfort.",
    list: conservativeOptions
  },
  {
    question: "How much does cryosurgery cost?",
    answer:
      "Most insurance providers cover most if not all of the cost. If you do not have insurance and you think that you may need assistance with payment, there is financing available, so make sure to ask about this during your consultation."
  }
];

const sectionNavItems = [
  { id: "cryo-overview", label: "Overview" },
  { id: "cryo-about", label: "Cryosurgery" },
  { id: "cryo-neuroma", label: "Morton's Neuroma" },
  { id: "cryo-procedure", label: "Procedure" },
  { id: "cryo-candidates", label: "Candidates" },
  { id: "cryo-benefits", label: "Benefits" },
  { id: "cryo-results", label: "Results" },
  { id: "cryo-recovery", label: "Recovery" },
  { id: "consultation", label: "Consultation" },
  { id: "cryo-faq", label: "FAQs" },
  { id: "cryo-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function CryosurgeryPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("cryo-overview");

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

    const nav = document.querySelector(".cryo-section-nav");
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
    <main className="cryo-page">
      {/* SECTION NAVIGATION */}
      <div className="cryo-section-nav">
        <nav
          className="cryo-section-nav-inner"
          aria-label="Cryosurgery page sections"
          ref={sectionNavRef}
        >
          {sectionNavItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-section-id={item.id}
              className={`cryo-section-nav-link ${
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

      <section className="cryo-hero" id="cryo-overview">
        <div
          className="cryo-hero-bg"
          style={{
            backgroundImage: `url(${IMAGES.hero})`
          }}
        />

        <div className="cryo-hero-overlay" />

        <div className="cryo-container">
          <motion.div
            className="cryo-hero-content"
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

            <h1 className="capitalize-text">Cryosurgery</h1>

            <p>
              A minimally invasive outpatient procedure at Florida Foot Institute, Regenerative Foot and Ankle Medicine to
              treat Morton’s Neuroma, relieve nerve pain, and help you return to
              your daily activities quickly.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS CRYOSURGERY (CRYOABLATION)?
      ===================================================== */}

      <section className="intro-section" id="cryo-about">
        <div className="cryo-container">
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
            <span className="eyebrow">MINIMALLY INVASIVE TREATMENT</span>

            <h2 className="capitalize-text">
              What is Cryosurgery (Cryoablation)?
            </h2>

            <p>
              Cryosurgery is a minimally invasive outpatient procedure performed
              at Florida Foot Institute, Regenerative Foot and Ankle Medicine under local anesthesia.
            </p>

            <p>
              Cryosurgery is done to treat Morton’s Neuroma, a painful growth of
              nerve tissue in the foot. Cryosurgery involves the use of liquid
              nitrogen delivered through a cryoprobe to cyclically freeze and
              degenerate the unhealthy nerve tissue that carries painful
              impulses to the brain by reducing the excitability and
              conductivity of the nerve.
            </p>

            <p>
              This procedure helps prevent future irritation and inflammation
              associated with Morton’s neuroma and allows you to return to your
              preoperative activities free of pain. While your treatment time can
              vary, at Florida Foot Institute, Regenerative Foot and Ankle Medicine in NYC Cryosurgery only takes
              approximately 15 minutes to treat one target area. This time may
              go longer if there are multiple areas to be treated.
            </p>

            <a href="#cryo-procedure" className="text-link">
              Learn About the Procedure
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          WHAT IS MORTON'S NEUROMA? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="cryo-neuroma">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist evaluating Morton's Neuroma"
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

          <h2 className="capitalize-text">What is Morton's Neuroma?</h2>

          <p>
            While the term, neuroma, usually refers to a benign tumor in a
            nerve, Morton's Neuroma refers to the painful thickening of the
            epineurium, the tissue surrounding the nerve(s) that leads to the
            toes.
          </p>

          <p>
            Morton's Neuroma is most commonly found between the heads of the
            third and fourth metatarsals, the long bones in your feet. When the
            metatarsals in your feet compress together because of either foot
            deformities, high-impact activities, or the use of tight shoes such
            as heels, the nerves between the metatarsals become irritated and
            swollen.
          </p>

          <p>
            This results in a feeling of stepping on a pebble when you walk or
            areas of numbness in your feet. To treat Morton’s Neuroma, the
            doctor will perform Cryosurgery to degenerate the unhealthy nerve
            tissue surrounding the nerve that is causing pain in your feet.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Painful thickening between the 3rd and 4th metatarsals
            </li>
            <li>
              <span />
              Triggered by deformities, high-impact activity, or tight shoes
            </li>
            <li>
              <span />
              Feels like stepping on a pebble when walking
            </li>
            <li>
              <span />
              Causes areas of numbness or nerve irritation in the toes
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          THE CRYOSURGERY PROCEDURE (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="cryo-procedure">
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
          <span className="eyebrow">THE PROCEDURE</span>

          <h2 className="capitalize-text">The Cryosurgery Procedure</h2>

          <p>
            <strong>Cryosurgery is NOT a superficial procedure.</strong>
          </p>

          <p>
            Cryosurgery differs from the Cryotherapy that most people are
            familiar with, which involves spraying the skin with cold nitrogen.
            Cryosurgery involves making a small incision and going deeper into
            the foot with a thin probe to target the nerve directly.
          </p>

          <a href="#cryo-benefits" className="text-link">
            Explore Benefits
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
            src={IMAGES.procedure}
            alt="Cryosurgery procedure targeting nerve tissue"
          />
        </motion.div>
      </section>

      {/* =====================================================
          CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="cryo-candidates"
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

          <h2 className="capitalize-text">Am I a Candidate for Cryosurgery?</h2>

          <p>
            To fully establish your eligibility for Cryosurgery New York City
            patients will need to contact Florida Foot Institute, Regenerative Foot and Ankle Medicine for a consultation. A
            trained medical professional will examine you and create a treatment
            plan based on cryosurgery to address your medical needs.
          </p>

          <a href="#consultation" className="text-link">
            Book a Consultation
            <ArrowRight size={16} />
          </a>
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
            alt="Patient consultation at Florida Foot Institute, Regenerative Foot and Ankle Medicine"
          />
        </motion.div>
      </section>

      {/* =====================================================
          BENEFITS GRID
      ===================================================== */}

      <section className="benefits-section" id="cryo-benefits">
        <div className="cryo-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">WHY CHOOSE CRYOSURGERY</span>

            <h2 className="capitalize-text">Benefits of Cryosurgery</h2>

            <p>
              There are many benefits to cryosurgery, from minimal downtime to
              preserving nerve function.
            </p>
          </motion.div>

          <div className="benefits-grid">
            {benefitItems.map(([number, title, text], index) => (
              <motion.div
                className={`benefit-card ${
                  index === benefitItems.length - 1 ? "benefit-card-wide" : ""
                }`}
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
                  delay: (index % 3) * 0.06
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
          RESULTS BANNER
      ===================================================== */}

      <section className="results-section" id="cryo-results">
        <div
          className="results-bg"
          style={{
            backgroundImage: `url(${IMAGES.walking})`
          }}
        />

        <div className="results-overlay" />

        <div className="cryo-container">
          <motion.div
            className="results-content"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">EXPECTED OUTCOMES</span>

            <h2 className="capitalize-text">Results from Cryosurgery</h2>

            <p>
              Cryosurgery preserves nerve function; it does not involve
              destroying or removing the nerve.
            </p>

            <p>
              Therefore, you will not have permanent numbness. The objective of
              Cryosurgery is to restore the affected nerve to its healthy state
              (unlike a neurectomy, which may result in permanent numbness or
              increased pain).
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="cryo-recovery">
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
            alt="Recovery from cryosurgery at TriBeCa Surgical Center"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">
            ATHLETIC MEDICINE AT TRIBECA SURGICAL CENTER
          </span>

          <h2 className="capitalize-text">Recovery from Cryosurgery</h2>

          <p>
            Health risks are minimal since this procedure doesn't require
            hardware, stitches, or removal of the nerve. Antibiotics are given to
            reduce the chances of infection.
          </p>

          <p>
            There is a minimal chance of bruising which will resolve within a
            few days. Cryosurgery is a minimally invasive same-day procedure
            performed through a small incision that does not require any
            hardware or stitches. The procedure takes approximately 15 minutes
            to perform under local anesthesia. Patients can bear weight
            immediately without crutches and can return to work the following
            day.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>No hardware, stitches, or nerve removal</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Approximately 15 minutes under local anesthesia</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Bear weight immediately without crutches</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Return to work the following day</span>
            </div>
          </div>
        </motion.div>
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
            SPORTS MEDICINE &amp; PODIATRY
          </span>

          <h2 className="capitalize-text">Your Consultation for Cryosurgery</h2>

          <p>
            You can call or email anytime to book your consultation with one of
            the specialists at Florida Foot Institute, Regenerative Foot and Ankle Medicine in New York City.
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

      <section className="faq-section" id="cryo-faq">
        <div className="cryo-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">CRYOSURGERY FAQS</span>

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
                        {item.list && (
                          <ul className="faq-check-list">
                            {item.list.map((point) => (
                              <li key={point}>
                                <span />
                                {point}
                              </li>
                            ))}
                          </ul>
                        )}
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

      {/* <section className="locations-section" id="cryo-locations">
        <div className="cryo-container">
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
