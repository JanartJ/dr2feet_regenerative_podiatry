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

const symptomItems = [
  [
    "01",
    "Numbness and Tingling",
    "Peripheral neuropathy can lead to reduced sensation in the feet."
  ],
  [
    "02",
    "Foot Sores or Ulcers",
    "Poor circulation and nerve damage may cause slow-healing sores."
  ],
  [
    "03",
    "Changes in Skin Color and Temperature",
    "Feet may become discolored and feel unusually warm or cold."
  ],
  [
    "04",
    "Swelling",
    "Fluid retention may lead to swelling, particularly around the ankles."
  ],
  [
    "05",
    "Pain or Burning Sensation",
    "Neuropathy can cause discomfort, pain, or a burning sensation."
  ],
  [
    "06",
    "Ingrown Toenails and Fungal Infections",
    "Diabetes can compromise nail health, increasing the risk of infections."
  ]
];

const preventionItems = [
  {
    title: "Blood Sugar Management",
    text: "Maintaining proper blood sugar levels is crucial to mitigate the risk of nerve damage and poor circulation."
  },
  {
    title: "Regular Foot Inspections",
    text: "Inspect your feet regularly for any cuts, sores, blisters, or changes in skin color or temperature."
  },
  {
    title: "Proper Daily Hygiene",
    text: "Daily washing and thorough drying help protect skin integrity and prevent fungal or bacterial infections."
  },
  {
    title: "Supportive Footwear & Protection",
    text: "Choosing comfortable, well-fitting footwear and avoiding walking barefoot reduces the risk of unnoticed injuries."
  },
  {
    title: "Regular Exercise",
    text: "Consistent physical activity promotes healthy blood circulation and supports overall foot health."
  },
  {
    title: "Routine Medical Check-Ups",
    text: "Adopting a comprehensive approach—combining lifestyle changes, medication adherence, and regular podiatry visits—is key to preventing complications."
  }
];

const faqItems = [
  {
    question: "When should I see a podiatrist for Diabetic Foot Care?",
    answer:
      "If you have diabetes, it is important to see a podiatrist for preventive foot care at least once a year. It is crucial to seek immediate consultation if any signs of foot problems arise, such as sores, swelling, or changes in sensation."
  },
  {
    question: "What are diabetic foot ulcers?",
    answer:
      "Diabetic foot ulcers are open sores or wounds on the feet, common in individuals with diabetes due to reduced sensation and poor circulation. They require prompt attention as they can lead to serious complications if left untreated."
  }
];

const sectionNavItems = [
  { id: "diabetic-overview", label: "Overview" },
  { id: "diabetic-about", label: "What Is A Diabetic Foot?" },
  { id: "diabetic-problems", label: "Diabetic Foot Problems" },
  { id: "diabetic-treatment", label: "Treatment" },
  { id: "diabetic-neuropathy", label: "Neuropathy" },
  { id: "diabetic-symptoms", label: "Symptoms" },
  { id: "diabetic-prevention", label: "Prevention" },
  { id: "diabetic-results", label: "Results" },
  { id: "diabetic-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "diabetic-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function DiabeticFootCarePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("diabetic-overview");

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
          aria-label="Diabetic foot care page sections"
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

      <section className="service-hero" id="diabetic-overview">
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

            <h1 className="capitalize-text">Diabetic Foot Care</h1>

            <p>
              Preventive check-ups, circulation and sensation testing, and
              specialized care at Florida Foot Institute, Regenerative Foot and Ankle Medicine to protect your feet and
              prevent diabetes-related complications.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS A DIABETIC FOOT?
      ===================================================== */}

      <section className="intro-section" id="diabetic-about">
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
            <span className="eyebrow">UNDERSTANDING THE RISK</span>

            <h2 className="capitalize-text">What Is a Diabetic Foot?</h2>

            <p>
              Diabetes patients are at risk of developing foot complications due
              to two diabetes-related issues: neuropathy (nerve damage) and
              impaired blood circulation. Neuropathy can cause a loss of
              sensation in the feet, meaning discomfort and pain may go
              unnoticed, and injuries can occur without warning. Moreover,
              diabetes can decrease blood flow in the feet, further complicating
              the healing process and hindering the delivery of oxygen,
              nutrients, and white blood cells crucial for resisting infection.
            </p>

            <p>
              There is a possibility that you might not realize if there are
              foreign objects stuck in one of your shoes. This can cause
              blisters or sores, leading to infections or persistent wounds,
              which may increase the risk of amputation.
            </p>

            <a href="#diabetic-treatment" className="text-link">
              Explore Diabetic Foot Care
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          DIABETIC FOOT PROBLEMS (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="diabetic-problems">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist performing diabetic foot evaluation"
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
          <span className="eyebrow">DIABETIC FOOT PROBLEMS</span>

          <h2 className="capitalize-text">
            What Are Diabetic Foot Problems?
          </h2>

          <p>
            Diabetes can lead to damage to the circulatory and nervous systems,
            particularly in the extremities like the feet. This increased risk
            of foot problems is often due to reduced blood flow and nerve
            damage.
          </p>

          <p>
            Even minor injuries, such as small cuts, can become serious
            complications for individuals with diabetes. Regular monitoring and
            prompt medical attention are essential to protect long-term foot
            health.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          TREATMENT / WHAT IS DIABETIC FOOT CARE? (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="diabetic-treatment">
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
          <span className="eyebrow">PREVENTIVE &amp; MEDICAL CARE</span>

          <h2 className="capitalize-text">What Is Diabetic Foot Care?</h2>

          <p>
            Prioritizing prevention in diabetic foot care is crucial. Regular
            foot check-ups are necessary for maintaining optimal health, and it
            is imperative to seek immediate medical attention for any detected
            foot issues. Preventive measures may include customized footwear,
            orthotics, and surgical interventions to address diabetic foot
            deformities.
          </p>

          <p>
            In rare instances such as severe infections or compromised blood
            flow threatening limb viability, our podiatrists at Florida Foot Institute, Regenerative Foot and Ankle Medicine
            may recommend salvage surgery to preserve the limb by restoring
            circulation or preventing infection spread. During your appointment
            at our Midtown or Florida clinics, your surgeon performs
            comprehensive tests to evaluate circulation and sensation for early
            detection.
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
            src={IMAGES.consultation}
            alt="Comprehensive circulation and sensation testing"
          />
        </motion.div>
      </section>

      {/* =====================================================
          WHAT IS DIABETIC NEUROPATHY? (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="diabetic-neuropathy"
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
          <span className="eyebrow">NERVE DAMAGE &amp; NUMBNESS</span>

          <h2 className="capitalize-text">What Is Diabetic Neuropathy?</h2>

          <p>
            Diabetes elevates blood sugar levels beyond the normal range. Over
            time, these persistently high blood sugar levels can damage blood
            vessels and nerves, leading to nerve dysfunction and numbness known
            as diabetic neuropathy.
          </p>

          <p>
            Due to the reduced sensation associated with neuropathy, minor foot
            injuries may go unnoticed, potentially leading to worsening ulcers
            and infections if not caught early.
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
            src={IMAGES.procedure}
            alt="Evaluating diabetic neuropathy and foot sensation"
          />
        </motion.div>
      </section>

      {/* =====================================================
          SYMPTOMS (BENEFITS GRID)
      ===================================================== */}

      <section className="benefits-section" id="diabetic-symptoms">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">SYMPTOMS</span>

            <h2 className="capitalize-text">
              Symptoms of Diabetic Foot Problems
            </h2>

            <p>
              Diabetic foot problems require vigilant monitoring for early
              detection. Watch for the following symptoms:
            </p>
          </motion.div>

          <div className="benefits-grid">
            {symptomItems.map(([number, title, text], index) => (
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
          PREVENTION (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="diabetic-prevention">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">PREVENTION</span>

            <h2 className="capitalize-text">
              How Can I Prevent Diabetic Foot Problems?
            </h2>

            <p>
              Preventing diabetic foot problems involves proactive self-care
              measures combined with a comprehensive approach to diabetes
              management.
            </p>
          </motion.div>

          <div className="options-grid">
            {preventionItems.map((item, index) => (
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
                  delay: (index % 2) * 0.08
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
          RESULTS (RESULTS BANNER)
      ===================================================== */}

      <section className="results-section" id="diabetic-results">
        <div
          className="results-bg"
          style={{
            backgroundImage: `url(${IMAGES.walking})`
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
            <span className="eyebrow">LONG-TERM OUTCOMES</span>

            <h2 className="capitalize-text">Diabetic Foot Care Results</h2>

            <p>
              Proper care for diabetic feet can bring positive outcomes within
              weeks or months when recommended practices are consistently
              followed—including blood sugar control, meticulous foot hygiene,
              and appropriate footwear to reduce symptoms and lower infection
              risk.
            </p>

            <p>
              Maintaining your results depends on regular monitoring, routine
              medical check-ups, and prompt action for any emerging issues.
              Combining these efforts with a holistic approach to diabetes
              management promotes better foot health and lessens the risk of
              complications.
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
            Schedule a Diabetic Foot Care Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices for comprehensive
            circulation and sensation testing and a proactive diabetic foot care
            plan.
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

      <section className="faq-section" id="diabetic-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">DIABETIC FOOT CARE FAQ</span>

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

      {/* <section className="locations-section" id="diabetic-locations">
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
