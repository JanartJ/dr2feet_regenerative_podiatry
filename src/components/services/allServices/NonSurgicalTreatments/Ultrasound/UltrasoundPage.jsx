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

const atAGlanceItems = [
  [
    "01",
    "Best For",
    "Plantar fasciitis, heel pain, Achilles tendonitis, and selected soft tissue injuries."
  ],
  ["02", "Treatment Type", "Non-surgical, in-office."],
  ["03", "Downtime", "Minimal to none."],
  ["04", "Pain Level", "Low."],
  ["05", "Appointment Length", "Usually short."],
  ["06", "When Results Appear", "Gradually over a series of visits."],
  [
    "07",
    "How Long Results Last",
    "Depends on the diagnosis and whether the underlying cause is addressed."
  ],
  [
    "08",
    "Number of Sessions",
    "Often multiple treatments rather than one visit."
  ]
];

const diagnosticVsTherapeutic = [
  {
    title: "Diagnostic Ultrasound",
    text: "Creates real-time images of soft tissue structures like tendons, fascia, and ligaments—especially when symptoms do not line up with what an X-ray can show. It is a safe, noninvasive imaging test that does not use radiation."
  },
  {
    title: "Therapeutic Ultrasound",
    text: "Does not create images. Instead, it uses sound waves as a treatment to send energy into injured tissue, helping reduce pain, improve blood flow, and support healing."
  },
  {
    title: "Ultrasound-Guided Treatment",
    text: "Uses real-time imaging to help place an instrument or needle more precisely during a procedure. At Florida Foot Institute, Regenerative Foot and Ankle Medicine, ultrasound is used selectively and only when it fits the diagnosis."
  }
];

const treatedConditions = [
  "Plantar fasciitis",
  "Chronic heel pain",
  "Achilles tendonitis",
  "Tendon irritation and overuse injuries",
  "Select ligament strains",
  "Soft tissue inflammation",
  "Some sports injuries",
  "Certain causes of ongoing foot and ankle pain"
];

const benefitItems = [
  "Non-surgical treatment",
  "Minimal to no downtime",
  "Low discomfort during the procedure",
  "May help relieve pain",
  "May help reduce pain and swelling in selected conditions",
  "May help increase blood flow to injured tissues",
  "Can support tissue healing in soft tissue injuries",
  "Can be paired with physical therapy, orthotics, and stretching",
  "Can be part of a broader plan before moving to more invasive procedures"
];

const goodCandidates = [
  "Plantar fasciitis",
  "Persistent heel pain",
  "Achilles tendonitis",
  "Mild to moderate soft tissue injuries",
  "Chronic inflammation",
  "Pain that has not fully improved with rest alone"
];

const notAGoodFit = [
  "The pain is coming from a fracture or severe structural problem",
  "The diagnosis points toward a different kind of treatment",
  "The condition is unlikely to respond to conservative care",
  "Surgery is already the more appropriate next step"
];

const aftercareTips = [
  "Supportive footwear",
  "Stretching",
  "Custom Orthotics",
  "Activity modification",
  "Follow-up visits to monitor improvement"
];

const sessionFactors = [
  "Your diagnosis",
  "How long symptoms have been present",
  "Which tissues are involved",
  "Whether ultrasound is being combined with physical therapy or other treatment",
  "How your body responds over the first few visits"
];

const comparisonOptions = [
  {
    title: "Ultrasound Therapy Vs. Shockwave Therapy",
    text: "Shockwave therapy is often used more aggressively for chronic plantar fasciitis and tendon pain. Ultrasound therapy is typically gentler and may be used earlier or as part of a more conservative approach."
  },
  {
    title: "Ultrasound Therapy Vs. Tenex",
    text: "Tenex is a minimally invasive procedure used to treat damaged tissue that has not improved with conservative care. Ultrasound therapy is non-surgical and is usually considered earlier in the treatment process."
  },
  {
    title: "Ultrasound Therapy Vs. Orthotics And Physical Therapy",
    text: "Orthotics and physical therapy help with alignment, pressure, strength, and movement. Ultrasound can support tissue healing, but it usually does not replace the need to fix how your body moves."
  },
  {
    title: "Ultrasound Therapy Vs. Cortisone Injection",
    text: "Cortisone can quickly reduce inflammation, but it is not always the best long-term solution for soft tissue pain. Ultrasound is less invasive and can help support healing without needing an injection."
  }
];

const combinedTreatments = [
  "Shockwave Therapy (EPAT)",
  "Custom Orthotics",
  "Physical Therapy",
  "Minimally Invasive Tendon Repair",
  "Stretching and mobility work",
  "Activity modification"
];

const faqItems = [
  {
    question: "Is Ultrasound Therapy The Same As Diagnostic Ultrasound?",
    answer:
      "No. Diagnostic ultrasound is used for imaging. Therapeutic ultrasound uses sound waves to help treat tissue and support healing."
  },
  {
    question: "Does Ultrasound Therapy Help Plantar Fasciitis?",
    answer:
      "It can help some patients, especially when plantar fasciitis is confirmed and ultrasound is being used as part of a broader treatment plan."
  },
  {
    question: "Can Ultrasound Therapy Relieve Pain And Reduce Inflammation?",
    answer:
      "It may. Ultrasound therapy can help relieve pain and reduce inflammation in selected soft tissue conditions, especially when it is paired with other appropriate care."
  },
  {
    question: "Does Ultrasound Therapy Increase Blood Flow?",
    answer:
      "It may help increase blood flow and improve circulation in targeted tissue, which is one reason it is used to support healing."
  },
  {
    question: "Does Ultrasound Therapy Hurt?",
    answer:
      "Usually not. Most patients describe the procedure as painless or nearly painless, with mild warmth or pressure at most."
  },
  {
    question: "Is Ultrasound Therapy Safe?",
    answer:
      "In general, yes. Ultrasound therapy has a low risk of complications when used appropriately. That said, excessive treatment duration or incorrect settings can create safety considerations, including superficial burns to the skin."
  }
];

const sectionNavItems = [
  { id: "us-overview", label: "Overview" },
  { id: "us-about", label: "What Is It?" },
  { id: "us-benefits", label: "Benefits" },
  { id: "us-candidates", label: "Candidates" },
  { id: "us-recovery", label: "Recovery" },
  { id: "us-results", label: "Results" },
  { id: "us-compare", label: "Compare Options" },
  { id: "us-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "us-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function UltrasoundPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("us-overview");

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
          aria-label="Ultrasound therapy page sections"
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

      <section className="service-hero" id="us-overview">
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
              ULTRASOUND THERAPY · FLORIDA, NYC
            </span>

            <h1 className="capitalize-text">Ultrasound</h1>

            <p>
              When foot or ankle pain keeps showing up, ultrasound therapy is
              one of the non-surgical tools we use at Florida Foot Institute, Regenerative Foot and Ankle Medicine to help
              calm pain, support healing, and treat soft-tissue conditions more
              conservatively.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS ULTRASOUND THERAPY?
      ===================================================== */}

      <section className="intro-section" id="us-about">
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
            <span className="eyebrow">NON-SURGICAL SOFT TISSUE CARE</span>

            <h2 className="capitalize-text">What Is Ultrasound Therapy?</h2>

            <p>
              Ultrasound therapy is a non-surgical treatment that uses
              high-frequency sound waves to send energy into injured soft
              tissue. The goal is to reduce pain, improve blood flow, and help
              the healing process.
            </p>

            <p>
              We use therapeutic ultrasound, which is different from the
              ultrasound used for pregnancy or general imaging. In podiatry,
              this therapy helps treat certain foot and ankle problems like soft
              tissue irritation, chronic inflammation, and overuse injuries. At
              Florida Foot Institute, Regenerative Foot and Ankle Medicine in Florida, ultrasound therapy is often paired
              with orthotics, physical therapy, stretching, or other
              non-surgical treatments as part of your care plan.
            </p>

            <a href="#us-compare" className="text-link">
              Compare Treatment Options
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          AT A GLANCE (BENEFITS GRID)
      ===================================================== */}

      <section className="benefits-section">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">AT A GLANCE</span>

            <h2 className="capitalize-text">Ultrasound Therapy Overview</h2>
          </motion.div>

          <div className="benefits-grid">
            {atAGlanceItems.map(([number, title, text], index) => (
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
          DIAGNOSTIC VS THERAPEUTIC (DIAGNOSIS SECTION)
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
            <span className="eyebrow">UNDERSTANDING ULTRASOUND</span>

            <h2 className="capitalize-text">
              Diagnostic Ultrasound Vs. Therapeutic Ultrasound
            </h2>
          </motion.div>

          <div className="diagnosis-grid">
            {diagnosticVsTherapeutic.map((item) => (
              <div key={item.title}>
                <h3 className="capitalize-text">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CONDITIONS TREATED (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section">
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
          <span className="eyebrow">TREATED CONDITIONS</span>

          <h2 className="capitalize-text">
            What Can Ultrasound Be Used To Treat?
          </h2>

          <p>
            Ultrasound therapy is generally used for soft tissue conditions
            rather than bone problems—including chronic inflammation, scar
            tissue, and other soft tissue issues when the goal is to support
            healing and reduce pain.
          </p>
        </motion.div>

        <div className="symptom-grid">
          {treatedConditions.map((item, index) => (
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
          HOW IT WORKS (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section">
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

          <h2 className="capitalize-text">How Does Ultrasound Therapy Work?</h2>

          <p>
            Your provider puts ultrasound gel on your skin to reduce friction
            and ensure good contact as high-frequency sound waves travel from
            the treatment head crystals into the targeted tissue below.
          </p>

          <p>
            <strong>Thermal Effects:</strong> Certain settings gently heat
            deeper tissues to increase blood flow, relax tight or irritated
            areas, and help muscles feel less stiff or painful.
          </p>

          <p>
            <strong>Non-Thermal Effects:</strong> Sound waves create small
            pressure changes and tiny vibrations inside the tissue—providing
            mechanical energy that helps support healing, especially in areas
            with damage or long-term inflammation.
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
            src={IMAGES.procedure}
            alt="Therapeutic ultrasound treatment using coupling gel"
          />
        </motion.div>
      </section>

      {/* =====================================================
          BENEFITS (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="us-benefits">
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
          <span className="eyebrow">BENEFITS</span>

          <h2 className="capitalize-text">
            What Are The Benefits Of Ultrasound?
          </h2>

          <p>
            Florida patients typically choose ultrasound therapy because it is
            a gentle, low-risk option that works best as part of a complete care
            plan—not as the only treatment.
          </p>
        </motion.div>

        <div className="symptom-grid">
          {benefitItems.map((item, index) => (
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
              <h3>{item}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          CANDIDATES (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="us-candidates">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist evaluating candidacy for ultrasound therapy"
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
          <span className="eyebrow">CANDIDATES</span>

          <h2 className="capitalize-text">Am I A Candidate For Ultrasound?</h2>

          <p>
            <strong>Good Candidates:</strong>
          </p>
          <ul className="check-list" style={{ marginBottom: "20px" }}>
            {goodCandidates.map((item) => (
              <li key={item}>
                <span />
                {item}
              </li>
            ))}
          </ul>

          <p>
            <strong>Who Is Not A Good Fit:</strong>
          </p>
          <ul className="check-list">
            {notAGoodFit.map((item) => (
              <li key={item}>
                <span />
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          PREPARATION & APPOINTMENT (EDITORIAL REVERSE)
      ===================================================== */}

      <section className="editorial-section editorial-reverse">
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
          <span className="eyebrow">WHAT TO EXPECT</span>

          <h2 className="capitalize-text">
            Preparation &amp; Your Appointment
          </h2>

          <p>
            Wear clothing and shoes that make your foot or ankle easy to
            examine, bring prior imaging or treatment history if you have it,
            and be ready to share when pain started and what you have already
            tried.
          </p>

          <p>
            During the visit, we apply gel to your skin and move a handheld
            ultrasound wand across the targeted area for a short treatment
            session. Most patients feel little or no discomfort—mild warmth,
            light pressure, or nothing at all.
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
            src={IMAGES.consultation}
            alt="Simple, painless ultrasound therapy appointment"
          />
        </motion.div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="us-recovery">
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
            alt="Quick recovery after ultrasound therapy"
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

          <h2 className="capitalize-text">Recovery After Ultrasound</h2>

          <p>
            Recovery after ultrasound therapy is usually quick and easy—most
            patients need no immediate or social downtime. Any activity
            restrictions depend more on your underlying diagnosis than on the
            ultrasound treatment itself.
          </p>

          <p>
            <strong>Provider Aftercare Tips:</strong>
          </p>
          <ul className="check-list">
            {aftercareTips.map((tip) => (
              <li key={tip}>
                <span />
                {tip}
              </li>
            ))}
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS & SESSIONS BANNER
      ===================================================== */}

      <section className="results-section" id="us-results">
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
            <span className="eyebrow">RESULTS &amp; SESSIONS</span>

            <h2 className="capitalize-text">
              When Will I See Results &amp; How Long Do They Last?
            </h2>

            <p>
              Some patients feel pain relief early, while others improve
              gradually over several sessions. For chronic problems like plantar
              fasciitis or heel pain, longer-lasting results usually depend on
              correcting the bigger mechanical cause—such as overload, poor
              biomechanics, or unsupportive footwear.
            </p>

            <p>
              <strong>Number of sessions depends on:</strong>{" "}
              {sessionFactors.join(", ")}.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          COMPARE OPTIONS (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="us-compare">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">COMPARE TREATMENTS</span>

            <h2 className="capitalize-text">
              Ultrasound Therapy Vs. Other Heel Pain Treatments
            </h2>
          </motion.div>

          <div className="options-grid">
            {comparisonOptions.map((item, index) => (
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
          COMBINED TREATMENTS (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section">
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
          <span className="eyebrow">COMPREHENSIVE CARE</span>

          <h2 className="capitalize-text">
            Can Ultrasound Be Combined With Other Treatments?
          </h2>

          <p>
            Yes. In many cases, ultrasound therapy is most useful when it is
            part of a broader plan. It may be combined with:
          </p>
        </motion.div>

        <div className="symptom-grid">
          {combinedTreatments.map((item, index) => (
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
              <span className="symptom-number">0{index + 1}</span>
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

          <h2 className="capitalize-text">Schedule A Consultation</h2>

          <p>
            Visit our Midtown or Florida offices for an accurate
            diagnosis and to find out if therapeutic ultrasound belongs in your
            treatment plan.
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

      <section className="faq-section" id="us-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">ULTRASOUND FAQ</span>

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

      {/* <section className="locations-section" id="us-locations">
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
