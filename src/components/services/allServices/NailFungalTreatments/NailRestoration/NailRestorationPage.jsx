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

const sectionNavItems = [
  { id: "nail-overview", label: "Overview" },
  { id: "nail-keryflex", label: "KeryFlex" },
  { id: "nail-why", label: "Why KeryFlex?" },
  { id: "nail-candidates", label: "Ideal Candidates" },
  { id: "nail-care", label: "Taking Care" },
  { id: "consultation", label: "Consultation" },
  { id: "nail-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function NailRestorationPage() {
  const [activeSection, setActiveSection] = useState("nail-overview");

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
          aria-label="Nail restoration page sections"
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

      <section className="service-hero" id="nail-overview">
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

            <h1 className="capitalize-text">Nail Restoration</h1>

            <p>
              Restore the appearance of damaged nails immediately with KeryFlex—
              a painless, medical-grade cosmetic solution trusted by Gotham
              Footcare in New York City.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS KERYFLEX?
      ===================================================== */}

      <section className="intro-section" id="nail-keryflex">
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
            <span className="eyebrow">KERYFLEX NAIL RESTORATION</span>

            <h2 className="capitalize-text">What is KeryFlex?</h2>

            <p>
              You don’t have to wait for your damaged nail to grow back.
              KeryFlex is a procedure that restores the appearance of damaged
              nails affected by fungus, defects, or trauma.
            </p>

            <p>
              It is a painless and easy way of restoring the nail with a
              medical-grade resin and attaching it to the remaining nail.
              KeryFlex is an immediate cosmetic solution that works by
              artificially creating a nail that does not disrupt the natural
              healing process.
            </p>

            <a href="#nail-why" className="text-link">
              Why Choose KeryFlex
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          WHY KERYFLEX? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="nail-why">
        <div className="split-image">
          <motion.img
            src={IMAGES.procedure}
            alt="KeryFlex medical-grade nail restoration"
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
          <span className="eyebrow">WHY KERYFLEX?</span>

          <h2 className="capitalize-text">Natural Look, Natural Feel.</h2>

          <p>
            KeryFlex gives patients a cosmetic solution while treating and
            healing their damaged toenails. It creates a healthy and natural
            looking nail, as well as allowing the healing process to take place.
          </p>

          <p>
            The non-porous nail allows moisture to penetrate between the natural
            and prosthetic nail, as well as bending with the natural movements
            of your toes and feet. It is also unaffected by acetone, nail polish
            or detergents. Not only does KeryFlex look natural and feel natural,
            you can treat it like your natural nail! When it comes to nail
            restoration, New York City based podiatry experts at Florida Foot Institute, Regenerative Foot and Ankle Medicine
            trust KeryFlex to get you back on your feet.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Non-porous medical-grade resin
            </li>
            <li>
              <span />
              Bends with natural toe and foot movements
            </li>
            <li>
              <span />
              Unaffected by acetone, nail polish, or detergents
            </li>
            <li>
              <span />
              Does not disrupt the natural healing process
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          IDEAL CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="nail-candidates"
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

          <h2 className="capitalize-text">Is KeryFlex for You?</h2>

          <p>
            Ask your podiatrist if you are experiencing fungal nail, change in
            nail shape due to injury, brittle nails, horizontal ridges, or
            discolored nails.
          </p>

          <p>
            However, if you are experiencing peripheral vascular disease,
            arterial insufficiency, peripheral neuropathy, suspicious pigmented
            lesions on the nail or in-grown toenails, we recommend that you ask
            your podiatrist if KeryFlex is right for you.
          </p>

          <a href="#consultation" className="text-link">
            Consult Our Podiatrists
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
            alt="Podiatrist evaluation for KeryFlex nail restoration"
          />
        </motion.div>
      </section>

      {/* =====================================================
          TAKING CARE (RECOVERY SECTION)
      ===================================================== */}

      <section className="recovery-section" id="nail-care">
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
            src={IMAGES.walking}
            alt="Caring for your KeryFlex nail restoration"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">TAKING CARE</span>

          <h2 className="capitalize-text">How Do I Take Care of My KeryFlex?</h2>

          <p>
            KeryFlex nails last generally between 2–5 months with little to no
            change to your regular nail routine. We recommend that you use a
            nail file to file down the nail as it grows. Treat it like your
            natural nail—it’s built to mold around your life!
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Generally lasts between 2 to 5 months</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Little to no change to your regular nail routine</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Use a nail file to file down the nail as it grows</span>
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
            Schedule a Nail Restoration Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices to find out if
            KeryFlex is the right cosmetic solution for your damaged nails.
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

      {/* <section className="locations-section" id="nail-locations">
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
