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

const causeItems = [
  {
    title: "Femoral Torsion",
    text: "The femur (thighbone) is rotated inward so that the child stands with both the knees and toes pointed inward. Surgery should only be considered if your child is 8–10 years old and this condition continues to cause significant walking difficulties."
  },
  {
    title: "Tibial Torsion",
    text: "The tibia (lower leg) is rotated inward while the knees point forward. Surgery should only be considered if your child is older than 9 years old and has an abnormal gait with constant tripping."
  },
  {
    title: "Metatarsus Adductus",
    text: "The foot is rotated and curved inward like a kidney bean. The foot is very flexible and can be straightened by gently pushing it in the opposite direction. When this condition is severe in babies aged 6–9 months, serial casts or special corrective shoes are applied with a high rate of success."
  }
];

const sectionNavItems = [
  { id: "pediatric-overview", label: "Overview" },
  { id: "pediatric-about", label: "What Are They?" },
  { id: "pediatric-worry", label: "Should I Be Worried?" },
  { id: "pediatric-diagnosis", label: "Diagnosis" },
  { id: "pediatric-causes", label: "Causes" },
  { id: "pediatric-treatment", label: "Treatment" },
  { id: "consultation", label: "Consultation" },
  { id: "pediatric-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function PediatricInToeingOutToeingPage() {
  const [activeSection, setActiveSection] = useState("pediatric-overview");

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
          aria-label="Pediatric in-toeing and out-toeing page sections"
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

      <section className="service-hero" id="pediatric-overview">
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

            <h1 className="capitalize-text">
              Pediatric In-Toeing &amp; Out-Toeing
            </h1>

            <p>
              Reassuring pediatric evaluations, gait assessments, and tailored
              guidance at Florida Foot Institute, Regenerative Foot and Ankle Medicine to support your child’s healthy
              development.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT ARE IN-TOEING AND OUT-TOEING?
      ===================================================== */}

      <section className="intro-section" id="pediatric-about">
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
            <span className="eyebrow">UNDERSTANDING PEDIATRIC GAIT</span>

            <h2 className="capitalize-text">
              What are In-Toeing and Out-Toeing?
            </h2>

            <p>
              Most adults’ feet point straight forward or slightly outward. In
              infants and children, in-toeing is common and generally noted by
              an inward rotated foot or feet when walking or running. If your
              child in-toes, she or he will most likely outgrow this condition
              naturally without intervention by age two.
            </p>

            <p>
              Out-toeing is just the opposite with an outward rotation of the
              foot or feet. Out-toeing is not as common as in-toeing, but in
              most cases, will also resolve naturally as the child develops.
            </p>

            <a href="#pediatric-causes" className="text-link">
              Explore Common Causes
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          SHOULD I BE WORRIED? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="pediatric-worry">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Pediatric foot specialist consultation"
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
          <span className="eyebrow">PEACE OF MIND</span>

          <h2 className="capitalize-text">
            Should I Be Worried About My Child's In-Toeing?
          </h2>

          <p>
            <strong>No.</strong>
          </p>

          <p>
            In most cases, alignment conditions in children such as outward
            bowing of the legs or inward positioning of the knees (also known as
            knock knees) are normal and will resolve in time as your child
            develops without casts, braces, or surgery. Flat feet, for instance,
            are also common in infants and young children and this will change
            as the arch begins to develop in your child’s foot by the age of 5.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          DIAGNOSIS (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="pediatric-diagnosis">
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
          <span className="eyebrow">DIAGNOSIS</span>

          <h2 className="capitalize-text">
            How Are In-Toeing and Out-Toeing Diagnosed?
          </h2>

          <p>
            If you want reassurance that your child is walking normally, visit
            Florida Foot Institute, Regenerative Foot and Ankle Medicine and your doctor will perform a thorough physical
            examination with gait assessment and x-rays on your child.
          </p>

          <a href="#consultation" className="text-link">
            Schedule an Evaluation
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
            src={IMAGES.consultation}
            alt="Pediatric physical examination and gait assessment"
          />
        </motion.div>
      </section>

      {/* =====================================================
          CAUSES (DIAGNOSIS SECTION GRID)
      ===================================================== */}

      <section className="diagnosis-section" id="pediatric-causes">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">CAUSES</span>

            <h2 className="capitalize-text">
              What Causes In-Toeing and Out-Toeing?
            </h2>
          </motion.div>

          <div className="diagnosis-grid">
            {causeItems.map((item) => (
              <div key={item.title}>
                <h3 className="capitalize-text">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          TREATMENT (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="pediatric-treatment"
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
          <span className="eyebrow">TREATMENT</span>

          <h2 className="capitalize-text">
            How Are In-Toeing and Out-Toeing Treated?
          </h2>

          <p>
            In general, treatment is not necessary as the common causes listed
            above are normal variations in your growing child. Orthotics can be
            made for your child to assist with walking and running; however,
            they are not necessary since rotation in your child’s bones usually
            improves over a period of time as the child grows and develops.
          </p>

          <p>
            Children with in-toeing or out-toeing may present some early
            challenges for you and your child, but you can expect your child to
            live a normal, active, and healthy life without any limitations in
            activities from simple outdoor games to competitive sports. If a
            functional problem exists and your child is unable to walk or run
            effectively, visit Florida Foot Institute, Regenerative Foot and Ankle Medicine.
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
            src={IMAGES.walking}
            alt="Active healthy child walking and running"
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
            Schedule a Pediatric Foot Consultation
          </h2>

          <p>
            For reassurance about your child’s walking pattern or if a
            functional problem exists, visit Florida Foot Institute, Regenerative Foot and Ankle Medicine in Midtown or
            Florida for a comprehensive exam and gait assessment.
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

      {/* <section className="locations-section" id="pediatric-locations">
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
