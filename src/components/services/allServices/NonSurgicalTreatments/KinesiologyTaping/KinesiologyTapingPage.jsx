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

const treatedConditions = [
  "Ankle Sprains & Instability",
  "Arthritic Pain",
  "Bunions",
  "Flat Feet or High Arches",
  "Hammertoes",
  "IT Band Syndrome",
  "Knee Pain",
  "Plantar Fasciitis (Arch / Heel Pain)",
  "Shin Splints",
  "Swelling & Lymphedema",
  "Tendonitis"
];

const contraindications = [
  "Deep vein thrombosis",
  "Kidney problems, such as renal failure",
  "Congestive heart failure",
  "Cancer",
  "Infection",
  "Aneurysm",
  "Open sores",
  "Undiagnosed rashes or skin irritations"
];

const sectionNavItems = [
  { id: "kt-overview", label: "Overview" },
  { id: "kt-about", label: "What Is KT Tape?" },
  { id: "kt-material", label: "KT Tape Material" },
  { id: "kt-how", label: "How It Works" },
  { id: "kt-candidates", label: "Ideal Candidates" },
  { id: "kt-contraindications", label: "Situational Uses" },
  { id: "consultation", label: "Consultation" },
  { id: "kt-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function KinesiologyTapingPage() {
  const [activeSection, setActiveSection] = useState("kt-overview");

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
          aria-label="Kinesiology taping page sections"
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

      <section className="service-hero" id="kt-overview">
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

            <h1 className="capitalize-text">Kinesiology Taping</h1>

            <p>
              Elastic therapeutic sports tape at Florida Foot Institute, Regenerative Foot and Ankle Medicine designed to
              support muscles, tendons, and ligaments, relieve pain, and
              accelerate recovery without restricting range of motion.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS KT TAPE?
      ===================================================== */}

      <section className="intro-section" id="kt-about">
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
            <span className="eyebrow">KINESIOLOGY TAPING</span>

            <h2 className="capitalize-text">What is KT Tape?</h2>

            <p>
              Kinesiology Tape is an elastic therapeutic sports tape used to
              support muscles, tendons, and ligaments in the treatment of pain
              and disability from athletic injury.
            </p>

            <a href="#kt-material" className="text-link">
              Learn About KT Tape Material
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          KT TAPE MATERIAL (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="kt-material">
        <div className="split-image">
          <motion.img
            src={IMAGES.procedure}
            alt="Kinesiology tape material and elasticity"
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
          <span className="eyebrow">KT TAPE MATERIAL</span>

          <h2 className="capitalize-text">What is KT Tape Made Of?</h2>

          <p>
            KT Tape is made of cotton and synthetic materials that create
            unidirectional elasticity. Unlike traditional rigid athletic tape,
            the elastic fibers of KT Tape stretch in length but not in width,
            giving KT Tape the advantage of providing stable support without
            restricting range of motion.
          </p>

          <p>
            KT Tape is also formulated with a hypo-allergenic, latex-free
            adhesive designed to release moisture which is critical for
            wearability and comfort. As a result, KT tape can provide superior
            comfort for longer periods of time, as it can withstand humidity,
            sweat, and showers over multiple days of wear.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Cotton and synthetic fibers with unidirectional elasticity
            </li>
            <li>
              <span />
              Stable support without restricting range of motion
            </li>
            <li>
              <span />
              Hypo-allergenic, latex-free moisture-releasing adhesive
            </li>
            <li>
              <span />
              Withstands humidity, sweat, and showers for multi-day wear
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          HOW IT WORKS (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="kt-how">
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
          <span className="eyebrow">HOW IT WORKS</span>

          <h2 className="capitalize-text">How Does KT Tape Work?</h2>

          <p>
            When the body is injured through impact or over-use, lymphatic fluid
            accumulates causing inflammation and increased pressure on muscles
            and tissues leading to significant discomfort or pain.
          </p>

          <p>
            When KT tape is properly applied, the elasticity in the KT tape
            gently lifts the skin, decompressing the layers of soft tissue
            below. This gentle lifting creates a space that enables greater
            movement of blood and lymphatic fluid, transporting white blood
            cells throughout the body, removing waste products, cellular debris,
            and bacteria, and ultimately alleviating pressure and swelling.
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
            src={IMAGES.walking}
            alt="Kinesiology taping supporting active recovery"
          />
        </motion.div>
      </section>

      {/* =====================================================
          IDEAL CANDIDATES / CONDITIONS (CENTER SECTION)
      ===================================================== */}

      <section className="center-section" id="kt-candidates">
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
          <span className="eyebrow">IDEAL CANDIDATES</span>

          <h2 className="capitalize-text">
            Who Should Use KT Tape and Why Use It?
          </h2>

          <p>
            KT tape can help support muscles and tendons as it provides pain
            relief and support with accelerated recovery so you don’t have to
            slow down. Lightweight and comfortable to wear, it can be used to
            prevent or treat many common joint and muscle-related injuries,
            including:
          </p>
        </motion.div>

        <div className="symptom-grid">
          {treatedConditions.map((condition, index) => (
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
                delay: (index % 3) * 0.05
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
          CONTRAINDICATIONS (CENTER SECTION)
      ===================================================== */}

      <section className="center-section" id="kt-contraindications">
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
          <span className="eyebrow">SITUATIONAL USES &amp; PRECAUTIONS</span>

          <h2 className="capitalize-text">
            Are There Any Situations Where KT Tape Should Not Be Used?
          </h2>

          <p>
            In general, KT should not be used with any condition contraindicated
            for soft-tissue mobilization or the following conditions:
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
            Schedule a Kinesiology Taping Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices to see how
            kinesiology taping can support your recovery and keep you moving
            comfortably.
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

      {/* <section className="locations-section" id="kt-locations">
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
