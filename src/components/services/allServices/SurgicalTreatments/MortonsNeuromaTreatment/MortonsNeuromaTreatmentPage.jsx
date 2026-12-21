import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

import "../ServicePage.css";

/*
|--------------------------------------------------------------------------
| IMAGE PLACEHOLDERS
|--------------------------------------------------------------------------
| Replace these asset paths with your actual image filenames.
*/

import heroImage from "../../../../../assets/footcare1.jpg";
import neuromaImage from "../../../../../assets/mortons-neuroma.png";
import symptomsImage from "../../../../../assets/mortons-neuroma-symptoms.png";


const IMAGES = {
  hero: heroImage,
  neuroma: neuromaImage,
  symptoms: symptomsImage,
  cryosurgery: "https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1000&q=85",
  recovery: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1000&q=85",
  facility: "https://images.unsplash.com/photo-1516841273335-e39b37888115?auto=format&fit=crop&w=1000&q=85"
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

const conservativeOptions = [
  "The use of shoes with a wide toe box and thick sole to prevent nerve irritation.",
  "Custom molded orthotics with neuroma-specific padding that can help offload pressure to the affected nerve.",
  "Padding and taping.",
  "Routine icing of the foot with a frozen bottle of water.",
  "Anti-inflammatory medications.",
  "Cortisone injections and/or physical therapy modalities such as electrical stimulation, ultrasound, and hydrotherapy to help reduce neuroma pain."
];

const cryosurgeryBenefits = [
  [
    "01",
    "Minimally Invasive In-Office Procedure",
    "Tiny incision and no stitches required."
  ],
  [
    "02",
    "Minimal Discomfort",
    "Performed comfortably in the office with minimal post-procedure discomfort."
  ],
  [
    "03",
    "No Casts or Crutches Required",
    "Walk out without bulky immobilization devices."
  ],
  [
    "04",
    "High Success Rate & Low Risk",
    "A safe, proven alternative to invasive nerve removal."
  ],
  [
    "05",
    "No Stump Neuroma Formation",
    "Avoids the 20% risk of a painful stump neuroma associated with nerve excision (neurectomy)."
  ],
  [
    "06",
    "Repeatable If Necessary",
    "Treatment can be repeated if additional symptom relief is needed."
  ],
  [
    "07",
    "Minimal to No Downtime",
    "Quickly return back to regular shoe gear and normal activities."
  ]
];

const sectionNavItems = [
  { id: "neuroma-overview", label: "Overview" },
  { id: "neuroma-about", label: "What Is Morton's Neuroma" },
  { id: "neuroma-symptoms", label: "Symptoms" },
  { id: "neuroma-treatment", label: "Treatment" },
  { id: "neuroma-cryosurgery", label: "What Is Cryosurgery?" },
  { id: "neuroma-recovery", label: "Risks & Recovery" },
  { id: "consultation", label: "Consultation" },
  { id: "neuroma-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function MortonsNeuromaTreatmentPage() {
  const [activeSection, setActiveSection] = useState("neuroma-overview");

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
          aria-label="Morton's neuroma treatment page sections"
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

      <section className="service-hero" id="neuroma-overview">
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

            <h1 className="capitalize-text">Morton's Neuroma Treatment</h1>

            <p>
              Comprehensive conservative care and minimally invasive cryosurgery
              at Florida Foot Institute, Regenerative Foot and Ankle Medicine to relieve nerve pain and restore comfortable
              movement.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          LEFT IMAGE / RIGHT CONTENT: WHAT IS MORTON'S NEUROMA?
      ===================================================== */}

      <section className="split-section" id="neuroma-about">
        <div className="split-image">
          <motion.img
            src={IMAGES.neuroma}
            alt="What is Morton's Neuroma"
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
            Morton's Neuroma is a painful growth of nerve tissue in the foot,
            most commonly found between the heads of the third and fourth
            metatarsals, the long bones in your feet.
          </p>

          <p>
            When the metatarsals in your feet compress together because of
            either foot deformities, high-impact activities, or the use of tight
            shoes (such as heels), the nerves between the metatarsals become
            irritated and swollen.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          LEFT CONTENT / RIGHT IMAGE: SYMPTOMS
      ===================================================== */}

      <section className="editorial-section" id="neuroma-symptoms">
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
          <span className="eyebrow">SYMPTOMS</span>

          <h2 className="capitalize-text">
            What are the symptoms of Morton's Neuroma?
          </h2>

          <p>
            Morton's Neuromas often feel as if you are walking on a pebble. You
            may experience radiating, tingling sensations shooting into your
            toes, typically the third and fourth toes.
          </p>

          <p>
            As a neuroma worsens, it can become extremely painful. Oftentimes,
            neuromas become one of the more difficult conditions in the foot to
            resolve.
          </p>

          <a href="#neuroma-treatment" className="text-link">
            Explore Treatment Options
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
            src={IMAGES.symptoms}
            alt="Symptoms of Morton's Neuroma"
          />
        </motion.div>
      </section>

      {/* =====================================================
          TREATMENT OPTIONS
      ===================================================== */}

      <section className="options-section" id="neuroma-treatment">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">MORTON'S NEUROMA TREATMENT</span>

            <h2 className="capitalize-text">
              What can be done to treat Morton's Neuromas?
            </h2>

            <p>
              Here at Florida Foot Institute, Regenerative Foot and Ankle Medicine in Florida, Morton's Neuroma treatment
              begins with conservative care. Opting for surgery such as a
              Neurectomy—which involves excising the affected nerve tissue—should
              be the last resort, as removing the nerve has a 20% risk of
              forming a painful stump neuroma in scar tissue.
            </p>
          </motion.div>

          <div className="options-grid">
            {conservativeOptions.map((option, index) => (
              <motion.article
                className="option-card"
                key={option}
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
                  delay: (index % 2) * 0.08
                }}
              >
                <span>0{index + 1}</span>
                <p>{option}</p>
              </motion.article>
            ))}
          </div>

          <motion.div
            className="intro-content"
            style={{ marginTop: "56px" }}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <p>
              At Florida Foot Institute, Regenerative Foot and Ankle Medicine, instead of surgically excising the nerve to
              treat Morton's Neuroma, NYC patients are offered a highly
              effective alternative option called <strong>Cryosurgery</strong>—a
              minimally invasive office-based procedure that requires no
              stitches and only takes 15 minutes to perform.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          WHAT IS CRYOSURGERY? (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="neuroma-cryosurgery"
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
          <span className="eyebrow">CRYOSURGERY (CRYOABLATION)</span>

          <h2 className="capitalize-text">
            What is Cryosurgery (Cryoablation) for Morton’s Neuroma?
          </h2>

          <p>
            Cryosurgery involves cyclically freezing the neuroma to degenerate
            the nerve tissue that carries painful impulses to the brain by
            reducing the irritation and sensitivity of the neuroma.
          </p>

          <p>
            This prevents future irritation and inflammation, allowing you to
            return to your preoperative activities free of pain.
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
            src={IMAGES.cryosurgery}
            alt="Cryosurgery for Morton's Neuroma"
          />
        </motion.div>
      </section>

      {/* =====================================================
          BENEFITS OF CRYOSURGERY
      ===================================================== */}

      <section className="benefits-section">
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
              Benefits of Cryosurgery for Morton's Neuromas
            </h2>
          </motion.div>

          <div className="benefits-grid">
            {cryosurgeryBenefits.map(([number, title, text], index) => (
              <motion.div
                className={`benefit-card ${
                  index === cryosurgeryBenefits.length - 1
                    ? "benefit-card-wide"
                    : ""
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
          RISKS & RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="neuroma-recovery">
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
            alt="Recovery from Morton's Neuroma treatment"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">RISKS &amp; RECOVERY</span>

          <h2 className="capitalize-text">
            What is the Recovery like for Morton's Neuroma Treatment?
          </h2>

          <p>
            Cryosurgery for Morton’s neuroma treatment is generally considered a
            safe and effective treatment option with a relatively quick recovery
            time compared to more invasive surgical procedures.
          </p>

          <p>
            However, as with any medical treatment, there are risks involved. It
            is important for patients to discuss these risks with their
            podiatrist to make an informed decision based on their individual
            condition and overall health. Regular follow-ups and adherence to
            post-procedure care instructions are crucial for optimal recovery
            and outcome.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Discuss individual risks with your podiatrist</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Relatively quick recovery compared to invasive surgery</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Attend regular follow-up appointments</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Follow all post-procedure care instructions</span>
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
            Schedule a Morton's Neuroma Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices for a thorough
            evaluation and a personalized treatment plan.
          </p>

          <button className="gold-button" type="button">
            Book an Appointment
            <ArrowRight size={17} />
          </button>
        </motion.div>
      </section>

      {/* =====================================================
          LOCATIONS
      ===================================================== */}

      {/* <section className="locations-section" id="neuroma-locations">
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
