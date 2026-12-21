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

const specializedInjuries = [
  "Runners’ injuries",
  "Dancers’ injuries",
  "Ankle sprains",
  "Turf Toe"
];

const podiatristRoles = [
  "Manage injuries",
  "Perform surgeries",
  "Combine therapies and medicine for complete healing"
];

const benefitsItems = [
  {
    title: "Advanced Treatment Options",
    text: "Our arsenal of specialized care includes cutting-edge medical and surgical treatments tailored to athletic recovery."
  },
  {
    title: "Athletic Performance Recommendations",
    text: "We work with your coaches and trainers to provide guidance on rehabilitation, nutrition, and performance training to help improve your skills."
  },
  {
    title: "Enhanced Injury & Re-Injury Prevention",
    text: "We closely monitor repetitive motion injuries and concussions, developing customized plans to protect your body and keep you competing."
  }
];

const candidateSymptoms = [
  "Lower leg pain",
  "Hip or Knee pain",
  "Pain in your ankles or feet",
  "Pain in the arches of your feet"
];

const sectionNavItems = [
  { id: "sports-overview", label: "Overview" },
  { id: "sports-injuries", label: "Sport Injuries" },
  { id: "sports-role", label: "What Does a Sports Podiatrist Do?" },
  { id: "sports-benefits", label: "Benefits" },
  { id: "sports-candidates", label: "Candidates" },
  { id: "consultation", label: "Consultation" },
  { id: "sports-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function SportsPodiatristPage() {
  const [activeSection, setActiveSection] = useState("sports-overview");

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
          aria-label="Sports podiatrist page sections"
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

      <section className="service-hero" id="sports-overview">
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

            <h1 className="capitalize-text">Sports Podiatrist</h1>

            <p>
              Take care of your feet and they will take care of you. A sports
              podiatrist at Florida Foot Institute, Regenerative Foot and Ankle Medicine manages the wear and tear on your
              feet to keep athletes performing at their best.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: TAKE CARE OF YOUR FEET
      ===================================================== */}

      <section className="intro-section">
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
            <span className="eyebrow">ATHLETIC FOOT CARE</span>

            <h2 className="capitalize-text">
              Take Care of Your Feet and They Will Take Care of You
            </h2>

            <p>
              An athlete’s feet are essential to their health and overall
              well-being. A ton of force travels through your bones and tissues
              every time your foot hits the ground. A sports podiatrist manages
              the foot care that impacts an athlete’s overall health by
              addressing the overall wear and tear on the feet.
            </p>

            <a href="#sports-injuries" className="text-link">
              Explore Sport Injuries
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          SPORT INJURIES (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="sports-injuries">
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
          <span className="eyebrow">SPORT INJURIES</span>

          <h2 className="capitalize-text">Specialized Sports Injury Care</h2>

          <p>
            The anatomy of the foot is complicated and often requires extensive
            evaluation before diagnosing and treating an injury. Our
            board-certified surgical podiatrist team in Florida specializes in
            returning patients to full health and preventing future injuries,
            especially:
          </p>
        </motion.div>

        <div className="symptom-grid">
          {specializedInjuries.map((injury, index) => (
            <motion.div
              key={injury}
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
              <h3 className="capitalize-text">{injury}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          WHAT DOES A SPORTS PODIATRIST DO? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="sports-role">
        <div className="split-image">
          <motion.img
            src={IMAGES.walking}
            alt="Sports podiatrist treating athletic injuries"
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
          <span className="eyebrow">EXPERT CARE</span>

          <h2 className="capitalize-text">
            What Does a Sports Podiatrist Do?
          </h2>

          <p>
            A sports podiatrist is a highly trained specialist and doctor
            familiar with sports injuries and the nuances of elite sports
            performance. Our elite team of sports podiatrists at Florida Foot Institute, Regenerative Foot and Ankle Medicine
            are clinical professionals involved in research and solving problems
            for our athletes.
          </p>

          <ul className="check-list" style={{ marginBottom: "20px" }}>
            {podiatristRoles.map((role) => (
              <li key={role}>
                <span />
                {role}
              </li>
            ))}
          </ul>

          <p>
            Injury prevention is critical to the care of our athletes, which is
            why we take great interest in how patients perform both in their
            chosen sport and in their daily activities.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          BENEFITS OF SPORTS MEDICINE (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="sports-benefits">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">BENEFITS</span>

            <h2 className="capitalize-text">Benefits of Sports Medicine</h2>

            <p>
              When you have a severe injury, it is vital to have a team of
              skilled professionals trained in sports medicine. Our team
              includes orthopedic surgeons, specialists, and physical therapists
              who collaborate with your coaches and trainers to get you back in
              performance shape quickly.
            </p>
          </motion.div>

          <div className="options-grid">
            {benefitsItems.map((item, index) => (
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
          AM I A CANDIDATE? (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="sports-candidates"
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
          <span className="eyebrow">CANDIDATES</span>

          <h2 className="capitalize-text">
            Am I a Candidate to See a Sports Podiatrist?
          </h2>

          <p>
            If you participate in a sport on a consistent basis and are
            experiencing any of the following issues, it is best to see a sports
            podiatrist:
          </p>

          <ul className="check-list" style={{ marginBottom: "20px" }}>
            {candidateSymptoms.map((symptom) => (
              <li key={symptom}>
                <span />
                {symptom}
              </li>
            ))}
          </ul>

          <p>
            Your specialist can coach you on warming up properly, injury
            prevention, and how proper gear enhances your skills and keeps you
            healthy. If you require surgery, Florida Foot Institute, Regenerative Foot and Ankle Medicine has one of the
            largest combined surgical experiences in New York City.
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
            src={IMAGES.doctor}
            alt="Sports podiatrist consultation at Florida Foot Institute, Regenerative Foot and Ankle Medicine"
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
            Schedule a Sports Podiatry Consultation
          </h2>

          <p>
            Meet with our board-certified surgical podiatrists in Midtown or
            Florida for a personalized treatment and injury
            prevention plan.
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

      {/* <section className="locations-section" id="sports-locations">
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
