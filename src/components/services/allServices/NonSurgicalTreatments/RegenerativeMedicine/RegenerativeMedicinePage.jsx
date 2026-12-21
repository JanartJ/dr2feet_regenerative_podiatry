import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Plus,
  MapPin
} from "lucide-react";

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

const a2mConditions = [
  {
    title: "Hallux Limitus / Hallux Rigidus",
    text: "Painful prominence over the top of the great toe joint accompanied by joint pain and limited mobility resulting in difficulty when running or wearing high heels."
  },
  {
    title: "Subtalar Joint Arthritis",
    text: "Painful prominence at the top of the midfoot that may be accompanied by pain when walking barefoot or in unsupported footwear."
  },
  {
    title: "Ankle Arthritis",
    text: "Painful popping sensation of the ankle joint with limited mobility during extracurricular activities."
  }
];

const b12Conditions = [
  "Neuralgia",
  "Neuritis",
  "Morton’s neuroma",
  "Peripheral Neuropathy"
];

const faqItems = [
  {
    question: "What are the advantages of A2M Injections?",
    answer:
      "A2M injections are non-invasive, carry no risks or side effects associated with corticosteroids, and can remain effective for a year."
  },
  {
    question: "What are the advantages of Vitamin B12 Injections?",
    answer:
      "Vitamin B12 injections are non-invasive, have no risks or side effects, and can be effective for a year."
  },
  {
    question: "What Conditions does A B12 Injection Treat?",
    answer:
      "If you experience a gradual onset of numbness, prickling, tingling, or sharp shooting pains in your feet you may be a candidate for B12 injections. They are used to treat Neuralgia, Neuritis, Morton’s neuroma, and Peripheral Neuropathy."
  }
];

const sectionNavItems = [
  { id: "regen-overview", label: "Overview" },
  { id: "regen-about", label: "What Is It?" },
  { id: "regen-a2m", label: "A2M" },
  { id: "regen-a2m-conditions", label: "A2M Conditions" },
  { id: "regen-arthritis", label: "A2M & Arthritis" },
  { id: "regen-b12", label: "B12 Injection" },
  { id: "regen-alternative", label: "Alternative Therapies" },
  { id: "regen-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "regen-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function RegenerativeMedicinePage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("regen-overview");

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
          aria-label="Regenerative medicine page sections"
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

      <section className="service-hero" id="regen-overview">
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

            <h1 className="capitalize-text">Regenerative Medicine</h1>

            <p>
              Harnessing the body’s own natural healing abilities with
              Alpha-2-Macroglobulin (A2M) and Vitamin B12 injections to address
              both inflammatory and neuropathic foot pain at Florida Foot Institute, Regenerative Foot and Ankle Medicine.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS REGENERATIVE MEDICINE?
      ===================================================== */}

      <section className="intro-section" id="regen-about">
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
            <span className="eyebrow">
              REGENERATIVE MEDICINE FOR FOOT PAIN
            </span>

            <h2 className="capitalize-text">
              What Is Regenerative Medicine for Foot Pain?
            </h2>

            <p>
              At our practice in NYC, regenerative medicine encompasses various
              techniques aimed at harnessing the body’s own natural healing
              abilities to repair and regenerate damaged tissues. In the context
              of foot pain, treatments like Alpha-2-Macroglobulin (A2M) and
              Vitamin B12 injections can be part of regenerative therapy.
            </p>

            <p>
              Alpha-2-Macroglobulin (A2M) is a protein found in blood plasma
              that plays a role in controlling inflammation and protecting
              cartilage from degradation. By neutralizing certain enzymes that
              contribute to cartilage breakdown, A2M injections can potentially
              slow down joint damage and alleviate pain. Vitamin B12 is a vital
              nutrient for nerve function and red blood cell formation;
              injections can help replenish deficient levels and reduce
              nerve-related pain and discomfort.
            </p>

            <a href="#regen-a2m" className="text-link">
              Learn About A2M &amp; B12
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          ALPHA-2-MACROGLOBULIN (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="regen-a2m">
        <div className="split-image">
          <motion.img
            src={IMAGES.procedure}
            alt="Alpha-2-Macroglobulin A2M regenerative injection"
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
          <span className="eyebrow">ALPHA-2-MACROGLOBULIN (A2M)</span>

          <h2 className="capitalize-text">What’s A2M?</h2>

          <p>
            Alpha-2-Macroglobulin (A2M) is a natural inhibitor produced by the
            liver that protects cartilage from proteins known to cause
            osteoarthritis.
          </p>

          <p>
            This compound is concentrated and then injected directly into
            affected joints, delivering the A2M supplement to inhibit the
            progression of arthritis.
          </p>

          <a href="#regen-a2m-conditions" className="text-link">
            Conditions A2M Treats
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </section>

      {/* =====================================================
          WHAT CONDITIONS DOES A2M TREAT? (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="regen-a2m-conditions">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">A2M CONDITIONS</span>

            <h2 className="capitalize-text">What Conditions Does A2M Treat?</h2>

            <p>
              A2M can eliminate most pain associated with mild to moderate
              osteoarthritis in the foot and ankle, including:
            </p>
          </motion.div>

          <div className="options-grid">
            {a2mConditions.map((item, index) => (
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
          HOW DOES A2M WORK TO STOP ARTHRITIS? (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="regen-arthritis">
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
          <span className="eyebrow">A2M &amp; ARTHRITIS</span>

          <h2 className="capitalize-text">
            How Does A2M Work to Stop Arthritis?
          </h2>

          <p>
            Genetics, lifestyle, and activities can all detrimentally wear and
            tear our joints, resulting in pain, swelling, and stiffness. In
            healthy joints, cartilage works as a buffer to prevent bone-on-bone
            contact. When arthritis develops, cartilage-destroying chemicals
            called <strong>Catabolic Proteases</strong> break down the joint
            until painful bone friction occurs.
          </p>

          <p>
            A2M halts the progression of osteoarthritis by inactivating and
            eliminating Catabolic Proteases. Once joint inflammation is subdued,
            A2M remaining in the joint promotes cartilage tissue growth to
            restore the joint—allowing you to return to an active lifestyle with
            no downtime. One injection can last longer than a year and can be
            repeated without the detrimental side effects commonly associated
            with corticosteroid injections.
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
            src={IMAGES.doctor}
            alt="Podiatrist explaining how A2M halts osteoarthritis"
          />
        </motion.div>
      </section>

      {/* =====================================================
          B12 INJECTION (EDITORIAL REVERSE)
      ===================================================== */}

      <section className="editorial-section editorial-reverse" id="regen-b12">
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
          <span className="eyebrow">CYANOCOBALAMIN</span>

          <h2 className="capitalize-text">B12 Injection (Cyanocobalamin)</h2>

          <p>
            Vitamin B-12 (cobalamin) is a water-soluble vitamin that plays an
            essential role in nerve function and regeneration. In cases of nerve
            damage, injections of a concentrated B12 dose directly surrounding
            the affected nerve have been shown to promote nerve regeneration and
            diminish pathologic nerve pain.
          </p>

          <ul className="check-list">
            {b12Conditions.map((condition) => (
              <li key={condition}>
                <span />
                {condition}
              </li>
            ))}
          </ul>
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
            src={IMAGES.consultation}
            alt="Vitamin B12 injection consultation at Florida Foot Institute, Regenerative Foot and Ankle Medicine"
          />
        </motion.div>
      </section>

      {/* =====================================================
          ALTERNATIVE THERAPIES (RESULTS BANNER)
      ===================================================== */}

      <section className="results-section" id="regen-alternative">
        <div
          className="results-bg"
          style={{
            backgroundImage: `url(${IMAGES.walking})`
          }}
        />

        <div className="results-overlay" />

        <div className="service-container">
          <motion.div
            className="results-content"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">ALTERNATIVE THERAPIES</span>

            <h2 className="capitalize-text">
              Non-Invasive Medical Advancements
            </h2>

            <p>
              We utilize the latest in non-invasive medical advancements to help
              patients avoid surgery and obtain pain relief with Achilles
              tendonitis, ankle arthritis, difficult to heal wounds, plantar
              fasciitis, and more—within two weeks with marked improvement in
              symptoms. Call our experienced team today to learn more about
              alternative therapies available.
            </p>
          </motion.div>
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
            Schedule a Regenerative Medicine Consultation
          </h2>

          <p>
            Consult with a podiatrist at Florida Foot Institute, Regenerative Foot and Ankle Medicine in Midtown or Downtown
            Florida to determine whether A2M or Vitamin B12 injections are
            right for your foot pain.
          </p>

          <button className="gold-button" type="button">
            Book an Appointment
            <ArrowRight size={17} />
          </button>
        </motion.div>
      </section>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <section className="faq-section" id="regen-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">
              REGENERATIVE MEDICINE TREATMENTS FAQS
            </span>

            <h2 className="capitalize-text">Frequently asked questions.</h2>
          </motion.div>

          <div className="faq-list">
            {faqItems.map((item, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  className={`faq-item ${isOpen ? "faq-item-open" : ""}`}
                  key={item.question}
                >
                  <button
                    type="button"
                    className="faq-question"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                  >
                    <span>{item.question}</span>

                    {isOpen ? <ChevronDown size={18} /> : <Plus size={18} />}
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="faq-answer"
                        initial={{
                          height: 0,
                          opacity: 0
                        }}
                        animate={{
                          height: "auto",
                          opacity: 1
                        }}
                        exit={{
                          height: 0,
                          opacity: 0
                        }}
                        transition={{
                          duration: 0.3
                        }}
                      >
                        <p>{item.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================
          LOCATIONS
      ===================================================== */}

      {/* <section className="locations-section" id="regen-locations">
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
