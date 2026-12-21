import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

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

const preventionTips = [
  "Wash your feet regularly and dry them thoroughly after bathing",
  "Keep your nails dry, short, and clean",
  "Avoid walking barefoot in public places such as communal bathing facilities and pools",
  "If you sweat excessively, change your socks often",
  "Use an antifungal spray or powder on your feet and the inside of your shoes"
];

const treatmentSteps = [
  {
    title: "01. Diagnosis & Nail Biopsy",
    text: "At Florida Foot Institute, Regenerative Foot and Ankle Medicine we properly diagnose the cause of toenail problems with a simple nail biopsy to confirm under microscopic evaluation the potential presence of a fungal infection. Treatment depends on the organism, severity, and overall health status."
  },
  {
    title: "02. Debridement & Trimming",
    text: "We initially remove as much of the affected nails as possible by trimming, filing, and mechanically debriding the nail to a more normal thickness and appearance."
  },
  {
    title: "03. Targeted Medications",
    text: "Medicated antifungal nail lacquer may be prescribed for a localized mild to moderate infection. Prescription oral antifungal medications may be prescribed for a more serious infection."
  }
];

const sectionNavItems = [
  { id: "fungus-overview", label: "Overview" },
  { id: "fungus-about", label: "What Is Nail Fungus?" },
  { id: "fungus-causes", label: "What Causes Nail Fungus?" },
  { id: "fungus-prevention", label: "Daily Prevention" },
  { id: "fungus-treatment", label: "Treatment" },
  { id: "fungus-clearanail", label: "ClearANail" },
  { id: "consultation", label: "Consultation" },
  { id: "fungus-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function NailFungusTreatmentsPage() {
  const [activeSection, setActiveSection] = useState("fungus-overview");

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
          aria-label="Nail fungus treatments page sections"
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

      <section className="service-hero" id="fungus-overview">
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

            <h1 className="capitalize-text">Nail Fungus Treatments</h1>

            <p>
              Accurate microscopic diagnosis, targeted medical care, and
              painless ClearANail Controlled Micro Penetration (CMP) at Gotham
              Footcare.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS NAIL FUNGUS?
      ===================================================== */}

      <section className="intro-section" id="fungus-about">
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

            <h2 className="capitalize-text">What is Nail Fungus?</h2>

            <p>
              Nail fungus is a condition that occurs when a microscopic fungus
              enters one or more nails.
            </p>

            <p>
              This condition often begins as an infection in the skin called
              tinea pedis, which is commonly referred to as athlete’s foot. As
              the nail fungus penetrates deeper into the nail, it may cause the
              nail to discolor, thicken, and develop crumbling edges—an
              unsightly and potentially painful problem.
            </p>

            <a href="#fungus-treatment" className="text-link">
              Explore Treatment Options
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          WHAT CAUSES NAIL FUNGUS? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="fungus-causes">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist evaluating nail fungus"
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
          <span className="eyebrow">CAUSES</span>

          <h2 className="capitalize-text">What Causes Nail Fungus?</h2>

          <p>
            The causative pathogens of toenail fungus include dermatophytes
            (organisms that feed on dead skin and nails), Candida (a
            classification of yeast), and mold.
          </p>

          <p>
            These microscopic organisms typically thrive in dark, warm, and
            moist environments. The insides of shoes are a perfect environment
            to harbor fungal organisms.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Dermatophytes (feed on dead skin and nails)
            </li>
            <li>
              <span />
              Candida (a classification of yeast)
            </li>
            <li>
              <span />
              Mold thriving in warm, moist environments
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          DAILY PREVENTATIVE CARE (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="fungus-prevention">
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
          <span className="eyebrow">PREVENTION</span>

          <h2 className="capitalize-text">Daily Preventative Care</h2>

          <p>
            The feet are more often neglected in personal grooming than other
            parts of the body, thus regular preventative care should be taken as
            part of one's daily regimen.
          </p>
        </motion.div>

        <div className="symptom-grid">
          {preventionTips.map((tip, index) => (
            <motion.div
              key={tip}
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
                delay: (index % 3) * 0.06
              }}
            >
              <span className="symptom-number">0{index + 1}</span>
              <h3>{tip}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          NAIL FUNGUS TREATMENT (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="fungus-treatment">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">DIAGNOSIS &amp; TREATMENT</span>

            <h2 className="capitalize-text">What Is Nail Fungus Treatment?</h2>
          </motion.div>

          <div className="diagnosis-grid">
            {treatmentSteps.map((step) => (
              <div key={step.title}>
                <h3 className="capitalize-text">{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CLEARANAIL TECHNOLOGY (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="fungus-clearanail">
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
          <span className="eyebrow">LATEST TECHNOLOGY</span>

          <h2 className="capitalize-text">ClearANail Procedure</h2>

          <p>
            At Florida Foot Institute, Regenerative Foot and Ankle Medicine we take pride in offering the latest technology
            to treat nail fungus. This is the reason we no longer offer Laser
            Nail Fungus Removal because it is not efficacious. ClearANail is a
            safe and painless new procedure that changes the way nail fungus is
            treated.
          </p>

          <p>
            This procedure is based on Controlled Micro Penetration (CMP) that
            creates controlled micro holes in the nail plate, allowing topical
            treatment to reach in higher concentration levels. These CMP
            pathways allow for increased efficiency of the treatment without any
            soft tissue injury. After being treated for nail fungus, New York
            City based podiatrists at Florida Foot Institute, Regenerative Foot and Ankle Medicine have seen results in as
            early as 2–8 weeks with no recovery time needed!
          </p>

          <a href="#consultation" className="text-link">
            Ask About ClearANail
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
            alt="ClearANail Controlled Micro Penetration nail fungus treatment"
          />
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
            Schedule a Nail Fungus Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices for a microscopic
            nail evaluation and a tailored ClearANail or medical treatment plan.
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

      {/* <section className="locations-section" id="fungus-locations">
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
