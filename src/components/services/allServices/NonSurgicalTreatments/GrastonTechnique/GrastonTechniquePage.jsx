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

const commonConditions = [
  "Fibromyalgia",
  "Nerve Pain",
  "Plantar Fasciitis (Arch / Heel Pain)",
  "Plantar Fibromas",
  "Post-Surgical Rehabilitation",
  "Scar Reduction",
  "Therapy Tarsal Tunnel Syndrome",
  "Tendinosis / Tendinitis (Primarily Achilles and Posterior Tibial Tendons)"
];

const contraindications = [
  "Certain types of Cancer",
  "Certain types of Kidney Disorders",
  "High blood pressure",
  "Hypersensitivity",
  "Open wounds",
  "Pregnancy",
  "Taking blood thinners",
  "Unhealed, complicated fractures",
  "Vascular Disorders"
];

const sectionNavItems = [
  { id: "graston-overview", label: "Overview" },
  { id: "graston-about", label: "What Is It?" },
  { id: "graston-conditions", label: "Common Conditions" },
  { id: "graston-details", label: "Does It Hurt & Frequency" },
  { id: "graston-contraindications", label: "Contraindications" },
  { id: "consultation", label: "Consultation" },
  { id: "graston-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function GrastonTechniquePage() {
  const [activeSection, setActiveSection] = useState("graston-overview");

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
          aria-label="Graston Technique page sections"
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

      <section className="service-hero" id="graston-overview">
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

            <h1 className="capitalize-text">Graston Technique</h1>

            <p>
              Patented instrument-assisted soft tissue therapy at Gotham
              Footcare to break up adhesions, reduce pain and swelling, and
              restore normal range of motion.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS THE GRASTON TECHNIQUE?
      ===================================================== */}

      <section className="intro-section" id="graston-about">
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
            <span className="eyebrow">PHYSICAL THERAPY TECHNIQUE</span>

            <h2 className="capitalize-text">
              What is the Graston Technique?
            </h2>

            <p>
              The Graston Technique® (GT) therapy is a highly successful
              patented physical therapy technique utilized by our licensed
              physicians at Florida Foot Institute, Regenerative Foot and Ankle Medicine, to treat all soft tissue
              conditions, whether they are acute, chronic, or post-surgical.
            </p>

            <p>
              The Graston Technique is performed using a uniquely designed
              stainless steel instrument to apply targeted progressive pressure
              to the affected area to break up adhesions, eliminate pain and
              swelling, increase blood flow to promote the regeneration of
              healthy tissue, and restore normal function and range of motion—
              allowing you to return to an active and healthy lifestyle.
            </p>

            <a href="#graston-conditions" className="text-link">
              View Common Conditions Treated
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          COMMON CONDITIONS (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="graston-conditions">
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
          <span className="eyebrow">COMMON CONDITIONS</span>

          <h2 className="capitalize-text">
            Most Common Foot Conditions Treated
          </h2>

          <p>
            Our Florida physicians use the Graston Technique to address a wide
            range of acute, chronic, and post-surgical soft tissue conditions.
          </p>
        </motion.div>

        <div className="symptom-grid">
          {commonConditions.map((condition, index) => (
            <motion.div
              key={condition}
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
              <span className="symptom-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="capitalize-text">{condition}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          DOES IT HURT & TREATMENT FREQUENCY (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="graston-details">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">TREATMENT DETAILS</span>

            <h2 className="capitalize-text">
              Comfort Level &amp; Treatment Frequency
            </h2>
          </motion.div>

          <div className="options-grid">
            <motion.article
              className="option-card"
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
                duration: 0.55
              }}
            >
              <span>01</span>
              <h3 className="capitalize-text">
                Does the Graston Technique Hurt?
              </h3>
              <p>
                When administered by a provider at Florida Foot Institute, Regenerative Foot and Ankle Medicine in New York
                City, Graston Technique therapy is administered to your comfort
                and pain tolerance. Your doctor will work with you to determine
                what is appropriate for your condition.
              </p>
              <ArrowRight size={17} />
            </motion.article>

            <motion.article
              className="option-card"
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
                delay: 0.08
              }}
            >
              <span>02</span>
              <h3 className="capitalize-text">
                How Often Does It Have to Be Done?
              </h3>
              <p>
                Treatments are based on your physician’s assessment of both your
                individual condition and expected goals. Most typically, this
                technique is performed 1–2x/week with at least 72 hours in
                between treatments and can be utilized in conjunction with other
                physical therapy modalities.
              </p>
              <ArrowRight size={17} />
            </motion.article>
          </div>
        </div>
      </section>

      {/* =====================================================
          CONTRAINDICATIONS (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="graston-contraindications">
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
          <span className="eyebrow">CONTRAINDICATIONS</span>

          <h2 className="capitalize-text">
            When Should the Graston Technique Not Be Used?
          </h2>

          <p>
            In general, the Graston Technique should not be used with any
            condition contraindicated for soft-tissue mobilization or the
            following conditions:
          </p>
        </motion.div>

        <div className="symptom-grid">
          {contraindications.map((item, index) => (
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
                delay: (index % 3) * 0.05
              }}
            >
              <span className="symptom-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="capitalize-text">{item}</h3>
            </motion.div>
          ))}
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
            Schedule a Graston Technique Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices to find out if
            Graston Technique therapy is right for your foot or ankle condition.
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

      {/* <section className="locations-section" id="graston-locations">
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
