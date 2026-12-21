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

const procedureSteps = [
  {
    title: "01. Local Anesthetic",
    text: "A local anesthetic is given to numb the affected area for a comfortable outpatient experience."
  },
  {
    title: "02. Ultrasound Imaging",
    text: "Ultrasound imaging identifies precisely the location of damaged scar tissue within the tendon."
  },
  {
    title: "03. TX1 Tissue Removal",
    text: "A small incision is made to allow the TX1 Tissue Removal System to go in and break up the damaged scar tissue with the use of high-frequency vibrations, while not affecting the surrounding healthy tissue."
  },
  {
    title: "04. Removal & Bandaging",
    text: "The Minimally Invasive Tendon Repair system gently removes the broken up scar tissue and an adhesive bandage is used to close the incision."
  }
];

const benefitItems = [
  [
    "01",
    "Chronic Pain Relief",
    "Removes painful scar tissue associated with chronic plantar fasciitis, Achilles tendonitis, or Posterior Tibial Tendonitis."
  ],
  [
    "02",
    "Faster Recovery Time",
    "Significantly reduces recovery from several months to minimal-to-no downtime with immediate return to work."
  ],
  [
    "03",
    "Small Incision",
    "Performed through a small incision that requires no stitches."
  ],
  [
    "04",
    "No Scarring",
    "Closed with a simple adhesive bandage, leaving no scar."
  ],
  [
    "05",
    "Lower Procedural Risk",
    "Avoids the risks from complications of traditional surgery or general anesthesia."
  ],
  [
    "06",
    "Return to Vigorous Activities",
    "Helps patients safely return to active lifestyles and vigorous activities."
  ]
];

const sectionNavItems = [
  { id: "tendon-overview", label: "Overview" },
  { id: "tendon-about", label: "About" },
  { id: "tendon-procedure", label: "The Procedure" },
  { id: "tendon-recovery", label: "Recovery" },
  { id: "tendon-benefits", label: "Benefits" },
  { id: "consultation", label: "Consultation" },
  { id: "tendon-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function MinimallyInvasiveTendonRepairPage() {
  const [activeSection, setActiveSection] = useState("tendon-overview");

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
          aria-label="Minimally invasive tendon repair page sections"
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

      <section className="service-hero" id="tendon-overview">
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
              MINIMALLY INVASIVE TENDON
            </span>

            <h1 className="capitalize-text">
              Minimally Invasive Tendon Repair
            </h1>

            <p>
              Removes painful scar tissue in less than 10 minutes with a small
              incision, no stitches, no scar, and no downtime from work.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: ABOUT THE PROCEDURE
      ===================================================== */}

      <section className="intro-section" id="tendon-about">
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
            <span className="eyebrow">MINIMALLY INVASIVE TENDON REPAIR</span>

            <h2 className="capitalize-text">
              Targeted Relief for Chronic Tendon Pain
            </h2>

            <p>
              Minimally Invasive Tendon Repair is a minimally invasive procedure
              that removes the painful scar tissue that may occur in chronic
              cases of plantar fasciitis or tendonitis such as Achilles
              tendonitis or Posterior Tibial Tendonitis.
            </p>

            <p>
              This procedure is performed with a small incision, it doesn’t
              require stitches and it leaves no scar. It takes less than 10
              minutes to perform, and requires no downtime from work.
            </p>

            <a href="#tendon-procedure" className="text-link">
              See How It Is Performed
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          THE PROCEDURE STEPS (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="tendon-procedure">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">THE PROCEDURE</span>

            <h2 className="capitalize-text">
              How is the Minimally Invasive Tendon Repair procedure performed?
            </h2>

            <p>
              The Minimally Invasive Tendon Repair procedure involves the
              following steps:
            </p>
          </motion.div>

          <div className="options-grid">
            {procedureSteps.map((item, index) => (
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

      <section className="recovery-section" id="tendon-recovery">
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
            alt="Recovery after Minimally Invasive Tendon Repair"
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
            How long does it take to recover?
          </h2>

          <p>
            Recovery time is significantly reduced from several months (with
            traditional surgery) to minimal to no downtime with immediate return
            to work.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Less than 10 minutes to perform</span>
            </div>
            <div>
              <strong>02</strong>
              <span>No stitches required and adhesive bandage closure</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Minimal to no downtime from work</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Immediate return to work in most cases</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          BENEFITS GRID
      ===================================================== */}

      <section className="benefits-section" id="tendon-benefits">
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
              What are the benefits of Minimally Invasive Tendon Repair
              treatment?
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

          <h2 className="capitalize-text">Schedule Your Consultation</h2>

          <p>
            Find out if Minimally Invasive Tendon Repair with the TX1 Tissue
            Removal System is right for your chronic plantar fasciitis or
            tendonitis.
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

      {/* <section className="locations-section" id="tendon-locations">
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
