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

const insertTypes = [
  {
    title: "Arch Supports",
    text: "Designed to support the foot's natural arch and help reduce strain during standing and walking."
  },
  {
    title: "Insoles",
    text: "Made of gel, foam, or plastic and slide inside the shoe to provide extra cushioning and support."
  },
  {
    title: "Heel Liners / Heel Cups",
    text: "Designed to provide extra cushioning and shock absorption in the heel region."
  }
];

const prescriptionCategories = [
  {
    title: "Functional Orthotics",
    text: "Created of a semi-rigid material like plastic or graphite. Functional orthotics are designed to control foot pain caused by abnormal motion and can also be used to treat injuries such as shin splints or tendinitis."
  },
  {
    title: "Accommodative Orthotics",
    text: "Softer orthotics designed to provide additional cushioning and support. They can be used to treat diabetic foot ulcers, painful calluses on the bottom of the foot, and other conditions that cause discomfort like plantar fasciitis."
  }
];

const sectionNavItems = [
  { id: "orthotics-overview", label: "Overview" },
  { id: "orthotics-inserts", label: "Orthotic Inserts" },
  { id: "orthotics-prescription", label: "Prescription Custom Orthotics" },
  { id: "orthotics-podiatrist", label: "Why See a Podiatrist?" },
  { id: "consultation", label: "Consultation" },
  { id: "orthotics-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function CustomOrthoticsPage() {
  const [activeSection, setActiveSection] = useState("orthotics-overview");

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
          aria-label="Custom orthotics page sections"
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

      <section className="service-hero" id="orthotics-overview">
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

            <h1 className="capitalize-text">Custom Orthotics Specialist</h1>

            <p>
              Fix structural problems of the feet. Dr. Miguel Cunha and the
              physicians at Florida Foot Institute, Regenerative Foot and Ankle Medicine prescribe custom orthotics for
              patients in Downtown, Midtown, and greater New York. Foot care is
              important—don’t delay treatment!
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT ARE ORTHOTIC INSERTS?
      ===================================================== */}

      <section className="intro-section" id="orthotics-inserts">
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
            <span className="eyebrow">ORTHOTIC INSERTS</span>

            <h2 className="capitalize-text">What Are Orthotic Inserts?</h2>

            <p>
              Orthotics are special inserts that go into your shoe to correct
              structural foot problems such as flat arches and foot and leg
              pain. Custom orthotics are specifically made to fit the unique
              shape of your feet to provide cushioning, comfort, and support.
            </p>

            <a href="#orthotics-prescription" className="text-link">
              Explore Prescription Custom Orthotics
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          COMMON TYPES OF SHOE INSERTS (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">SHOE INSERT TYPES</span>

            <h2 className="capitalize-text">
              The Most Common Types of Shoe Inserts
            </h2>
          </motion.div>

          <div className="diagnosis-grid">
            {insertTypes.map((item) => (
              <div key={item.title}>
                <h3 className="capitalize-text">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          PRESCRIPTION CUSTOM ORTHOTICS (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="orthotics-prescription">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">PRESCRIPTION CUSTOM ORTHOTICS</span>

            <h2 className="capitalize-text">
              What Are Prescription Custom Orthotics?
            </h2>

            <p>
              Over-the-counter orthotics are generally a one-size-fits-all
              product. Custom prescription orthotics are specially created to
              the unique structure of your feet—designed to match the precise
              way that you move, cushioning and supporting with each step after
              a complete evaluation of your feet, ankles, and legs. Prescription
              orthotics are divided into two categories:
            </p>
          </motion.div>

          <div className="options-grid">
            {prescriptionCategories.map((item, index) => (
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
          WHY SEE A PODIATRIST? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="orthotics-podiatrist">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist prescribing custom orthotics"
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
          <span className="eyebrow">EXPERT EVALUATION</span>

          <h2 className="capitalize-text">
            Why Should I See a Podiatrist for Orthotics?
          </h2>

          <p>
            Podiatrists use orthotics to treat a variety of foot problems. They
            examine your feet and the way you walk to evaluate how you stand and
            move. This helps the podiatrist design custom inserts that meet your
            specific needs.
          </p>

          <p>
            Podiatrist-prescribed foot orthotics decrease foot pain and improve
            function. At Florida Foot Institute, Regenerative Foot and Ankle Medicine in New York City, custom orthotics are
            offered by Dr. Cunha to help treat foot conditions for both children
            and adults.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Complete evaluation of feet, ankles, and legs
            </li>
            <li>
              <span />
              Custom-molded to match your unique structure and gait
            </li>
            <li>
              <span />
              Decreases foot pain and improves overall function
            </li>
            <li>
              <span />
              Available for both children and adults
            </li>
          </ul>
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
            Schedule a Custom Orthotics Consultation
          </h2>

          <p>
            Visit Dr. Miguel Cunha and the Florida Foot Institute, Regenerative Foot and Ankle Medicine team in Midtown or
            Florida for a comprehensive evaluation and custom
            prescription orthotics tailored to your feet.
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

      {/* <section className="locations-section" id="orthotics-locations">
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
