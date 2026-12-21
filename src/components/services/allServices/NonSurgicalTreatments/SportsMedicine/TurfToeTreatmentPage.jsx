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

const symptomItems = [
  "Pain at the base of the great toe joint",
  "Limited range of motion in the great toe joint",
  "Bruising",
  "Swelling"
];

const treatmentSteps = [
  "R.I.C.E (Rest, Ice, Compress, and Elevate) to calm initial inflammation",
  "Immobilization with a pneumatic walking boot if needed",
  "Topical and/or oral NSAIDs to help reduce pain and swelling",
  "In-office physical therapy to restore strength and flexibility",
  "Kinesiology taping to limit mobility of strained tissue and promote healing"
];

const sectionNavItems = [
  { id: "turftoe-overview", label: "Overview" },
  { id: "turftoe-about", label: "What Is Turf Toe?" },
  { id: "turftoe-symptoms", label: "Symptoms" },
  { id: "turftoe-treatment", label: "Turf Toe Treatment" },
  { id: "consultation", label: "Consultation" },
  { id: "turftoe-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function TurfToeTreatmentPage() {
  const [activeSection, setActiveSection] = useState("turftoe-overview");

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
          aria-label="Turf toe treatment page sections"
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

      <section className="service-hero" id="turftoe-overview">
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

            <h1 className="capitalize-text">Turf Toe Treatment</h1>

            <p>
              Comprehensive physical and radiographic evaluation, targeted
              immobilization, and sports rehabilitation at Florida Foot Institute, Regenerative Foot and Ankle Medicine to
              heal great toe joint sprains safely.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS TURF TOE?
      ===================================================== */}

      <section className="intro-section" id="turftoe-about">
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
            <span className="eyebrow">UNDERSTANDING TURF TOE</span>

            <h2 className="capitalize-text">What is Turf Toe?</h2>

            <p>
              Turf Toe is the common term used to describe a sprain of the
              ligaments surrounding the great toe joint. It is caused by a
              forceful upward push, also known as hyperdorsiflexion of the toe,
              while the rest of the foot remains stationary. Turf Toe can result
              gradually from the repetitive strain of the ligaments or suddenly
              from an acute injury.
            </p>

            <p>
              Many activities that require dorsiflexion or landing on the great
              toe can cause Turf Toe. Although it is commonly associated with
              football players who play on artificial turf, it affects athletes
              in other sports including basketball, soccer, wrestling,
              gymnastics, and dance.
            </p>

            <a href="#turftoe-treatment" className="text-link">
              Explore Turf Toe Treatment
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          SYMPTOMS (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="turftoe-symptoms">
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
          <span className="eyebrow">SYMPTOMS</span>

          <h2 className="capitalize-text">What are the Symptoms of Turf Toe?</h2>

          <p>
            Common signs of a sprain in the ligaments surrounding the great toe
            joint include:
          </p>
        </motion.div>

        <div className="symptom-grid">
          {symptomItems.map((item, index) => (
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
                delay: (index % 2) * 0.06
              }}
            >
              <span className="symptom-number">0{index + 1}</span>
              <h3>{item}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          TREATMENT & RECOVERY (RECOVERY SECTION)
      ===================================================== */}

      <section className="recovery-section" id="turftoe-treatment">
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
            alt="Turf Toe evaluation and treatment at Florida Foot Institute, Regenerative Foot and Ankle Medicine"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">DIAGNOSIS &amp; TREATMENT</span>

          <h2 className="capitalize-text">How to Treat Turf Toe?</h2>

          <p>
            At Florida Foot Institute, Regenerative Foot and Ankle Medicine, your New York City Turf Toe treatment provider
            will perform a thorough physical and radiographic evaluation of the
            great toe joint to rule out both soft tissue and osseous injury.
            This injury can range from a mild sprain to a ruptured ligament,
            with recovery time ranging from less than a week to more than a
            month depending on severity.
          </p>

          <ul className="check-list" style={{ marginBottom: "20px" }}>
            {treatmentSteps.map((step) => (
              <li key={step}>
                <span />
                {step}
              </li>
            ))}
          </ul>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Mild sprains may recover in less than a week</span>
            </div>
            <div>
              <strong>02</strong>
              <span>More severe injuries can take more than a month</span>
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
            Schedule a Turf Toe Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices for a thorough
            physical and radiographic evaluation and a personalized recovery
            plan.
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

      {/* <section className="locations-section" id="turftoe-locations">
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
