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

const treatmentOptions = [
  {
    title: "Anti-Inflammatory Medications",
    text: "Topical and oral nonsteroidal anti-inflammatories (NSAIDs) to help ease pain and inflammation. Always discuss oral medication with your primary care physician prior to taking it."
  },
  {
    title: "Taping & Strapping",
    text: "Targeted taping and strapping techniques to support the arch and reduce strain on irritated soft tissue."
  },
  {
    title: "Ice & Massage Therapy",
    text: "Ice and massage therapy to calm inflammation, soothe discomfort, and ease tension along the arch."
  },
  {
    title: "Physical Therapy",
    text: "Passive and active physical therapy to strengthen supporting muscles, improve mobility, and stabilize the foot."
  },
  {
    title: "Proper Fitting Arch Supports",
    text: "Arch supports designed to improve alignment, distribute weight evenly, and relieve pressure on the plantar arch."
  },
  {
    title: "Surgical Intervention",
    text: "When conservative therapy does not alleviate painful flat feet, flat foot surgery may be required to repair damaged tendons and ligaments. In severe cases, midfoot joint implants and/or bone repair may be required."
  }
];

const sectionNavItems = [
  { id: "flatfeet-overview", label: "Overview" },
  { id: "flatfeet-about", label: "What Are Flat Feet?" },
  { id: "flatfeet-causes", label: "What Causes Flat Feet?" },
  { id: "flatfeet-treatment", label: "Flat Feet Treatment" },
  { id: "consultation", label: "Consultation" },
  { id: "flatfeet-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function FlatFeetTreatmentPage() {
  const [activeSection, setActiveSection] = useState("flatfeet-overview");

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
          aria-label="Flat feet treatment page sections"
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

      <section className="service-hero" id="flatfeet-overview">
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

            <h1 className="capitalize-text">Flat Feet Treatment</h1>

            <p>
              Taking care of your foot is important. Florida podiatrist Dr.
              Miguel Cunha and the team at Florida Foot Institute, Regenerative Foot and Ankle Medicine provide arch
              supports, therapies, and tailored treatments for flat feet.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT ARE FLAT FEET?
      ===================================================== */}

      <section className="intro-section" id="flatfeet-about">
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
            <span className="eyebrow">UNDERSTANDING FLAT FEET</span>

            <h2 className="capitalize-text">What Are Flat Feet?</h2>

            <p>
              A common foot type is flat feet. Flat feet can be either
              symptomatic or asymptomatic, flexible or rigid. Flat feet in
              infants and toddlers is normal—due to an undeveloped longitudinal
              arch, children’s feet appear flat. As the bones in the foot fully
              develop, normal arches appear by adulthood.
            </p>

            <p>
              Pronation is a term used to describe the inward leaning motion of
              the foot and ankle bones towards the arch. The amount of pronation
              correlates with arch height: the more a person pronates, the
              flatter the arch will be. Many people who over-pronate do not
              experience any pain or discomfort. When flat feet become
              symptomatic, a thorough foot evaluation is recommended.
            </p>

            <a href="#flatfeet-treatment" className="text-link">
              Explore Treatment Options
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          WHAT CAUSES FLAT FEET? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="flatfeet-causes">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist evaluating flat feet and posterior tibial tendonitis"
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

          <h2 className="capitalize-text">What Causes Flat Feet?</h2>

          <p>
            Posterior Tibial Tendonitis or Adult Acquired Flatfoot is another
            term used to describe painful progressive flatfoot. This occurs when
            the posterior tibial tendon gets inflamed or injured.
          </p>

          <p>
            The posterior tibial tendon helps to hold the arch in proper
            position, and when this tendon is damaged, a painful lowering or
            collapse of the arch develops. Chronic rigid flat foot and
            functional limb length discrepancies can occur if left untreated.
            Severely rigid flat feet can also lead to Posterior Tibial
            Tendonitis due to the constant strain of the tendon.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Posterior Tibial Tendonitis (Adult Acquired Flatfoot)
            </li>
            <li>
              <span />
              Inflammation or injury to the arch-supporting tendon
            </li>
            <li>
              <span />
              Risk of chronic rigid flat foot if left untreated
            </li>
            <li>
              <span />
              Potential functional limb length discrepancies
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          FLAT FEET TREATMENT (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="flatfeet-treatment">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">FLAT FEET TREATMENT</span>

            <h2 className="capitalize-text">
              What Is the Treatment for Flat Feet?
            </h2>

            <p>
              Treatment for symptomatic flat feet focuses on relieving pain,
              supporting the arch, and preventing further progression. Always
              discuss oral medication with your primary care physician prior to
              taking it.
            </p>
          </motion.div>

          <div className="options-grid">
            {treatmentOptions.map((item, index) => (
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
            Schedule a Flat Feet Consultation
          </h2>

          <p>
            Meet with Dr. Miguel Cunha and the team at Florida Foot Institute, Regenerative Foot and Ankle Medicine in
            Midtown or Florida for a thorough evaluation and tailored
            treatment plan.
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

      {/* <section className="locations-section" id="flatfeet-locations">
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
