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

const procedureOptions = [
  {
    title: "Wedge Resection",
    text: "This is the most common kind of ingrown toenail removal procedure, in which only the offending slant of the toenail is removed. This is also known as a slant-back procedure."
  },
  {
    title: "Toenail Removal",
    text: "In this procedure, also known as nail plate avulsion, the doctor might end up removing the entire toenail due to severe infection. It can take several months up to a year for the toenail to grow back."
  },
  {
    title: "Matrixectomy",
    text: "This surgery not only removes the offending nail border but also a small portion of the nail bed to prevent reoccurrence of the ingrown toenail."
  }
];

const faqItems = [
  {
    question: "How do I know if I need ingrown toenail removal?",
    answer:
      "The biggest way to know if you need surgery is if you have tried to treat your ingrown toenail at home and have been unsuccessful. In addition, if there are signs of infection, such as extreme pain, pus, redness, or even fever, you should get medical care immediately. Finally, if you have a health condition such as bad circulation or nerve damage, you should avoid home treatment and seek treatment from a medical professional."
  },
  {
    question: "Is ingrown toenail removal painful?",
    answer:
      "Not really. You will be numb for the duration of the procedure. However, after the procedure, if you wear shoes too soon, the pressure may be painful against your healing toe, especially if you have the entire toenail and/or toe bed removed. It’s important to follow doctor instructions to minimize discomfort and speed the healing process."
  },
  {
    question: "How much does ingrown toenail removal cost?",
    answer:
      "Most private health insurance companies will cover some if not all of the cost. If your insurance doesn’t cover the procedure or if you do not have insurance, there are financing and payment plans available."
  }
];

const sectionNavItems = [
  { id: "ingrown-overview", label: "Overview" },
  { id: "ingrown-about", label: "What It Is" },
  { id: "ingrown-benefits", label: "Benefits" },
  { id: "ingrown-candidates", label: "Ideal Candidates" },
  { id: "ingrown-procedure", label: "Removal Procedure" },
  { id: "ingrown-recovery", label: "Recovery" },
  { id: "ingrown-results", label: "Results" },
  { id: "consultation", label: "Consultation" },
  { id: "ingrown-faq", label: "FAQs" },
  { id: "ingrown-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function IngrownToenailRemovalPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("ingrown-overview");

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
          aria-label="Ingrown toenail removal page sections"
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

      <section className="service-hero" id="ingrown-overview">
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

            <h1 className="capitalize-text">Ingrown Toenail Removal</h1>

            <p>
              Fast, effective in-office treatment at Florida Foot Institute, Regenerative Foot and Ankle Medicine to relieve
              pain, treat infection, and help prevent recurring ingrown
              toenails.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS INGROWN TOENAIL REMOVAL?
      ===================================================== */}

      <section className="intro-section" id="ingrown-about">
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
            <span className="eyebrow">UNDERSTANDING THE CONDITION</span>

            <h2 className="capitalize-text">
              What is Ingrown Toenail Removal?
            </h2>

            <p>
              An ingrown toenail is a common, usually painful condition in which
              the nail grows into the skin of your toe or the skin grows over
              the nail.
            </p>

            <p>
              While this can happen with any of your toes, it most commonly
              affects your big toe. You can usually treat ingrown toenails at
              home, but if they become infected, then you may need ingrown
              toenail removal by a medical professional. This will alleviate the
              condition and keep the toe from developing any more serious
              issues.
            </p>

            <a href="#ingrown-procedure" className="text-link">
              Learn About the Procedure
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="ingrown-benefits">
        <div className="split-image">
          <motion.img
            src={IMAGES.walking}
            alt="Relieving ingrown toenail pain and restoring comfort"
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
          <span className="eyebrow">BENEFITS</span>

          <h2 className="capitalize-text">
            Benefits of Ingrown Toenail Removal
          </h2>

          <p>
            Ingrown toenails can be unsightly, painful, and extremely tender. If
            it becomes infected, it can increase the possibility of the
            infection spreading to the rest of the foot, which is a serious
            concern for someone who may have a medical condition such as
            diabetes or who might participate in sports.
          </p>

          <p>
            Removing the ingrown toenail allows the infection to be treated,
            along with the associated skin and tissue. This will resolve the
            pain and tenderness in the toe (or foot) so that a person can once
            more wear shoes in comfort and/or continue with their regular daily
            activities.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Resolves pain and tenderness in the toe
            </li>
            <li>
              <span />
              Allows effective treatment of infection
            </li>
            <li>
              <span />
              Helps prevent infection from spreading
            </li>
            <li>
              <span />
              Return to comfortable footwear and daily activities
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          IDEAL CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="ingrown-candidates"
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
            Am I a Candidate for Ingrown Toenail Removal?
          </h2>

          <p>
            Not all ingrown toenails need removal, but it may be necessary if
            you have recurring ingrown toenails, at-home treatments have been
            unsuccessful, or if you have a medical condition that may cause
            complications from an infected toe.
          </p>

          <p>
            To find out if you need ingrown toenail removal, New York City
            patients are encouraged to contact Florida Foot Institute, Regenerative Foot and Ankle Medicine and schedule a
            consultation. The doctors will examine you to verify your
            eligibility and get started on your treatment plan.
          </p>

          <a href="#consultation" className="text-link">
            Schedule Your Evaluation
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
            src={IMAGES.doctor}
            alt="Podiatrist evaluating an ingrown toenail"
          />
        </motion.div>
      </section>

      {/* =====================================================
          REMOVAL PROCEDURE (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="ingrown-procedure">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">REMOVAL PROCEDURE</span>

            <h2 className="capitalize-text">
              The Ingrown Toenail Removal Procedure
            </h2>

            <p>
              This outpatient procedure normally uses local anesthesia to numb
              the toe (in some cases, a patient experiencing anxiety may choose
              to receive light sedation). The entire procedure should take less
              than 15 minutes to perform, though this can vary depending on if
              there are multiple ingrown toenails present. At Florida Foot Institute, Regenerative Foot and Ankle Medicine in
              New York City, removal involves removing part of the nail,
              recutting the toenail into a straight edge, and treating the nail
              bed underneath.
            </p>
          </motion.div>

          <div className="options-grid">
            {procedureOptions.map((item, index) => (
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
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="ingrown-recovery">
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
            alt="Recovery from ingrown toenail removal"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">RECOVERY</span>

          <h2 className="capitalize-text">
            Recovery from Ingrown Toenail Removal
          </h2>

          <p>
            You will be able to walk directly after your toenail removal. You
            should be able to return to work the day after your procedure.
          </p>

          <p>
            It’s also recommended to wear open-toe shoes for at least a week
            after surgery. You will be given a postoperative shoe to wear after
            your surgery to allow the toe to heal more easily and ease any
            discomfort from the pressure of shoes against your foot. You should
            be fully recovered in 2 weeks, though this can vary depending on the
            severity of your condition and which procedure was used.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Walk directly after your procedure</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Return to work the day after surgery</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Wear open-toe or postoperative shoes for at least 1 week</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Full recovery typically takes about 2 weeks</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS BANNER
      ===================================================== */}

      <section className="results-section" id="ingrown-results">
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
            <span className="eyebrow">EXPECTED OUTCOMES</span>

            <h2 className="capitalize-text">
              Results from Ingrown Toenail Removal
            </h2>

            <p>
              You will immediately notice the change in your toe after your
              procedure. A full toenail removal will take several months up to a
              year for the toenail to grow back.
            </p>

            <p>
              Ingrown toenail surgery is effective and will prevent recurring
              pain and infection. However, if you wear a certain kind of shoe or
              participate in activities that create pressure on your toe, you
              can get an ingrown toenail again. If you recognize the signs early
              enough, you should be able to treat them without surgery.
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
            Your Consultation for Ingrown Toenail Removal
          </h2>

          <p>
            While not all ingrown toenails need medical attention, if you have
            an infection, a recurring ingrown toenail, or a medical condition
            such as diabetes, you may need surgery for ingrown toenail removal.
            Contact Florida Foot Institute, Regenerative Foot and Ankle Medicine in New York City today to recommend an
            optimal treatment plan for you.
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

      <section className="faq-section" id="ingrown-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">INGROWN TOENAIL REMOVAL FAQ</span>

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

      {/* <section className="locations-section" id="ingrown-locations">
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
