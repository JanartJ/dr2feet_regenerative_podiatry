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

const comparisonOptions = [
  {
    title: "Traditional 2D Osteotomy Surgery",
    text: "The bone at the bump is cut and simply pushed inward without addressing the actual joint that is causing the deformity. Traditional surgery only corrects the structural deformity in two planes and does not account for the abnormal rotation of the metatarsal as it dislocates over time."
  },
  {
    title: "Lapiplasty 3D Bunion Correction",
    text: "Derotation, alignment, and repair of a bunion deformity is performed in three planes to address the dislocated first metatarsal joint directly—correcting the core cause of the condition permanently."
  }
];

const benefitItems = [
  [
    "01",
    "No More Foot Pain",
    "Eliminate the pain, discomfort, and inconvenience caused by unstable bunion deformities."
  ],
  [
    "02",
    "Walking Longer Distances",
    "Restore proper alignment and stability so you can stay on your feet longer with confidence."
  ],
  [
    "03",
    "More Shoe Options",
    "Reduce the prominent bump and enjoy wearing a wider variety of footwear comfortably."
  ],
  [
    "04",
    "Overall Better Quality of Life",
    "Address the root cause in three planes for comprehensive, long-term relief."
  ]
];

const faqItems = [
  {
    question: "Is Lapiplasty painful?",
    answer:
      "While some tenderness may occur after this procedure, typically, patients report less pain after lapiplasty than with traditional bunionectomy."
  },
  {
    question: "Is Lapiplasty safe?",
    answer:
      "This is a very safe procedure when performed by a trained professional. Potential associated risks are mitigated thoroughly with proper preoperative planning and postoperative care."
  },
  {
    question: "Is Lapiplasty permanent?",
    answer:
      "In most cases, because lapiplasty addresses the root cause of the bunion, it is a permanent solution."
  },
  {
    question: "Will my insurance cover Lapiplasty?",
    answer:
      "In most cases, health insurance will cover the cost of lapiplasty when it is considered medically necessary. Any potential out of pocket expenses not covered by insurance will be discussed with you in great detail during your consultation."
  }
];

const sectionNavItems = [
  { id: "lapiplasty-overview", label: "Overview" },
  { id: "lapiplasty-about", label: "About the Procedure" },
  { id: "lapiplasty-comparison", label: "2D vs 3D" },
  { id: "lapiplasty-benefits", label: "Benefits" },
  { id: "lapiplasty-candidates", label: "Ideal Candidates" },
  { id: "lapiplasty-preparation", label: "Preparation" },
  { id: "lapiplasty-procedure", label: "Treatment" },
  { id: "lapiplasty-recovery", label: "Recovery & Results" },
  { id: "consultation", label: "Consultation" },
  { id: "lapiplasty-faq", label: "FAQs" },
  { id: "lapiplasty-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function LapiplastyPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("lapiplasty-overview");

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
          aria-label="Lapiplasty page sections"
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

      <section className="service-hero" id="lapiplasty-overview">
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

            <h1 className="capitalize-text">Lapiplasty</h1>

            <p>
              A superior solution for bunions. If shoe inserts, bunion splints,
              and cortisone shots haven't solved the root cause, Lapiplasty 3D
              Bunion Correction at Florida Foot Institute, Regenerative Foot and Ankle Medicine offers a permanent way
              forward.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: LAPIPLASTY 3D AT Florida Foot Institute, Regenerative Foot and Ankle Medicine
      ===================================================== */}

      <section className="intro-section" id="lapiplasty-about">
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
            <span className="eyebrow">A SUPERIOR SOLUTION FOR BUNIONS</span>

            <h2 className="capitalize-text">
              Lapiplasty 3D Bunion Correction at Florida Foot Institute, Regenerative Foot and Ankle Medicine
            </h2>

            <p>
              We strive to offer our patients the most innovative, effective,
              and modern methods and technologies for correcting a wide variety
              of foot and ankle problems.
            </p>

            <p>
              Lapiplasty 3D is a truly revolutionary new way to correct bunion
              issues at the root for comprehensive, long-term results. The
              skilled podiatrists at Florida Foot Institute, Regenerative Foot and Ankle Medicine in New York City are ready
              to guide you through every step of the lapiplasty process.
            </p>

            <a href="#lapiplasty-procedure" className="text-link">
              See How the Procedure Works
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          WHAT IS A BUNION & WHAT IS LAPIPLASTY (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Lapiplasty 3D bunion consultation"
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
          <span className="eyebrow">WHAT IS A BUNION?</span>

          <h2 className="capitalize-text">Addressing the Root Cause</h2>

          <p>
            A bunion is a painful bony bump that develops when the first
            metatarsal projects out at the inside of the big toe joint. This
            structural deformity is usually genetically inherited and can
            progressively worsen over time as a result of foot stress,
            arthritis, and use of improper shoe gear.
          </p>

          <p>
            <strong>What is Lapiplasty?</strong> Lapiplasty 3D Bunion Correction
            is a surgical system that works to correct a bunion by addressing
            the root of this condition that involves the dislocation of the
            first metatarsal joint near the middle of the foot that causes the
            bunion to project outwards. Using highly specialized tools and
            implants, the bone position is corrected and stabilized for
            comprehensive and, in most cases, permanent correction.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          LAPIPLASTY VS TRADITIONAL 2D OSTEOTOMY (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="lapiplasty-comparison">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">THE DIFFERENCE</span>

            <h2 className="capitalize-text">
              Lapiplasty vs Traditional 2D Osteotomy Surgery
            </h2>

            <p>
              Understanding why correcting the bunion in three planes provides a
              more comprehensive, lasting outcome than traditional two-plane
              techniques.
            </p>
          </motion.div>

          <div className="options-grid">
            {comparisonOptions.map((item, index) => (
              <motion.article
                className="option-card"
                key={item.title}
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
                <span>0{index + 1}</span>

                <h3 className="capitalize-text">{item.title}</h3>

                <p>{item.text}</p>

                <ArrowRight size={17} />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS OF LAPIPLASTY (BENEFITS GRID)
      ===================================================== */}

      <section className="benefits-section" id="lapiplasty-benefits">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">BENEFITS</span>

            <h2 className="capitalize-text">Benefits of Lapiplasty</h2>

            <p>
              Those who suffer from bunions understand the many ways they can
              negatively affect daily life. With Lapiplasty 3D Bunion
              Correction, the pain, discomfort, and inconvenience of your
              bunions can be completely eliminated.
            </p>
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
          CANDIDATES (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="lapiplasty-candidates">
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

          <h2 className="capitalize-text">Lapiplasty Candidates</h2>

          <p>
            Lapiplasty candidates should be in generally good health and able to
            tolerate surgery and recovery.
          </p>

          <p>
            In most cases, our lapiplasty patients have a moderate to severe
            bunion bump, experience difficulty wearing many types of shoes, and
            may experience frequent pain or numbness in the affected toe and
            foot.
          </p>

          <a href="#consultation" className="text-link">
            Check Your Eligibility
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
          <img src={IMAGES.walking} alt="Patient walking comfortably" />
        </motion.div>
      </section>

      {/* =====================================================
          CONSULTATION & PREPARATION (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="lapiplasty-preparation"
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
          <span className="eyebrow">PREPARATION</span>

          <h2 className="capitalize-text">Consultation and Preparation</h2>

          <p>
            One of the most important parts of our practice is ensuring that
            each patient receives optimal care that matches their symptoms and
            needs.
          </p>

          <p>
            At a consultation, we’ll spend time discussing your medical history
            and lifestyle goals to determine if lapiplasty surgery is a great
            option for you. Preparation for lapiplasty mainly involves preparing
            your home and caretakers to ensure you have the best possible
            recovery.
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
            alt="Pre-surgical consultation and planning"
          />
        </motion.div>
      </section>

      {/* =====================================================
          PROCEDURE STEPS (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="lapiplasty-procedure">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">TREATMENT</span>

            <h2 className="capitalize-text">The Lapiplasty Procedure</h2>

            <p>
              This is a multi-step procedure performed under anesthesia that
              usually takes about one to two hours.
            </p>
          </motion.div>

          <div className="diagnosis-grid">
            <div>
              <h3 className="capitalize-text">01. Midfoot Alignment</h3>
              <p>
                Begins by adjusting the midfoot joint back to normal alignment
                using highly specialized equipment.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">02. Precision Preparation</h3>
              <p>
                Using a precision guide, a small amount of bone is removed from
                the unstable joint, and the remaining surfaces are compressed
                together to form a new, corrected bone position.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">03. Titanium Stabilization</h3>
              <p>
                Finally, titanium plates are attached to the area to maintain
                alignment and stability of the first metatarsal.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          RESULTS, RECOVERY & AFTERCARE (RECOVERY SECTION)
      ===================================================== */}

      <section className="recovery-section" id="lapiplasty-recovery">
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
            alt="Recovery and rehabilitation after Lapiplasty"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">RECOVERY &amp; RESULTS</span>

          <h2 className="capitalize-text">Results, Recovery, and Aftercare</h2>

          <p>
            Because this technique is performed using light sedation, you will
            need assistance, including a driver, afterward. While full recovery
            can take six to eight weeks, many patients are able to put weight on
            their feet after just a few days.
          </p>

          <p>
            It’s important to follow all guidelines laid out by your surgeon for
            post-surgical care to ensure proper healing and the best possible
            outcomes.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Light sedation — arrange a driver for after surgery</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Many patients bear weight after just a few days</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Full recovery typically takes 6 to 8 weeks</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Follow all post-surgical care guidelines</span>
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
            Florida Foot Institute, Regenerative Foot and Ankle Medicine · FLORIDA, NYC
          </span>

          <h2 className="capitalize-text">
            Schedule Your Lapiplasty 3D Bunion Correction Consultation Today
          </h2>

          <p>
            We are here to serve you and all your foot needs. Call today at
            (212) 921-7900. You can also easily message us or schedule an
            appointment online.
          </p>

          <a href="tel:2129217900" className="gold-button">
            Call (212) 921-7900
            <ArrowRight size={17} />
          </a>
        </motion.div>
      </section>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <section className="faq-section" id="lapiplasty-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">LAPIPLASTY FAQ</span>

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

      {/* <section className="locations-section" id="lapiplasty-locations">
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
