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
    "Heel pain, plantar fasciitis, recurrent ankle sprains, running injuries, shoe-related discomfort, overpronation, flat feet, and early gait deviations."
  ],
  ["02", "Assessment Type", "Non-invasive clinical gait analysis."],
  ["03", "Downtime", "None."],
  ["04", "Pain Level", "None."],
  [
    "05",
    "Appointment Length",
    "Varies depending on what is being assessed; some visits are brief, while a more complete running analysis may take longer."
  ],
  [
    "06",
    "Used For",
    "Diagnosis, injury prevention, orthotic planning, shoe recommendations, rehabilitation programs, and performance support."
  ]
];

const evaluationMetrics = [
  {
    title: "Foot Strike",
    text: "We look at how the foot meets the ground, how quickly it loads, and where pressure is concentrated. A person may be landing too heavily through the heel, rolling too far inward, or shifting force toward the outside of one foot."
  },
  {
    title: "Pronation And Supination",
    text: "Pronation and supination are normal parts of human gait. Problems usually happen when one pattern becomes excessive or poorly controlled. Overpronation can place more strain on the plantar fascia and surrounding tissues."
  },
  {
    title: "Arch Type And Pressure Distribution",
    text: "High arches, low arches, and more neutral arches each create different loading patterns. Pressure measurement systems help show where force is landing and whether weight distribution makes injury more likely."
  },
  {
    title: "Alignment, Stride Length, And Step Mechanics",
    text: "We study stride length, step symmetry, body segment control, and whether movement feels smooth or compensatory—catching smaller inefficiencies that only become obvious under repeated load."
  },
  {
    title: "Joint Motion And Joint Angles",
    text: "A more advanced biomechanical analysis may look at joint angles, joint kinematics, and how the lower body moves through three dimensions—showing how the ankle, knee, hip, and pelvis work together."
  },
  {
    title: "Ground Reaction Forces And Loading",
    text: "With more advanced tools, we assess ground reaction forces and how they move through the body. That matters because repeated stress, even from everyday walking, can gradually overload the same tissues."
  }
];

const gaitTypes = [
  {
    title: "Walking Gait Analysis",
    text: "Often the best starting point for patients with heel pain, plantar fasciitis, ankle pain, balance concerns, or discomfort during normal daily activity."
  },
  {
    title: "Running Gait Analysis",
    text: "Useful when symptoms show up during training, workouts, or sports—helping us study running mechanics, technique, cadence, and form tied to performance and injury prevention."
  },
  {
    title: "Treadmill Analysis",
    text: "Gives us a controlled way to watch repeated movement, especially helpful when assessing running gait, stride length, posture, and behavior over multiple steps."
  },
  {
    title: "Video And Motion Analysis",
    text: "High-speed video slows movement down to reveal details easy to miss with the naked eye. In some settings, motion capture, inertial sensors, or infrared cameras track motion more precisely."
  },
  {
    title: "Digital Pressure And Scan-Based Review",
    text: "Pressure measurement systems and foot scans help show arch behavior, force distribution, and loading patterns—especially useful when considering orthotics or footwear."
  }
];

const conditionsList = [
  "Plantar fasciitis",
  "Heel pain",
  "Achilles tendonitis",
  "Flat feet and overpronation",
  "Forefoot overload",
  "Recurrent ankle sprains",
  "Shin splints",
  "Runner’s knee",
  "IT band syndrome",
  "Sports-related overuse injuries",
  "Some gait disorders",
  "Knee, hip, or back pain influenced by foot posture and alignment"
];

const nextStepItems = [
  "Changes in footwear",
  "Custom orthotics",
  "Physical therapy",
  "Strengthening for specific muscle groups",
  "Gait retraining",
  "Activity modification",
  "Adjustments to a training routine",
  "Further diagnostic workup if symptoms suggest something more complex"
];

const preparationItems = [
  "Bring the shoes you wear most often",
  "Bring running shoes if symptoms show up during training or workouts",
  "Wear comfortable clothes that make movement easy",
  "Bring any current orthotics",
  "Bring prior imaging if it relates to the same problem",
  "Be ready to describe when symptoms show up and what seems to trigger them"
];

const candidateItems = [
  "You have recurring heel pain or foot pain",
  "You have plantar fasciitis or Achilles tendonitis",
  "You keep getting the same running injuries",
  "You want to reduce injury risk before increasing training",
  "You are recovering from an injury and want to move more efficiently",
  "You want to improve running performance",
  "You feel like your stride has changed, or you’ve never felt comfortable"
];

const faqItems = [
  {
    question: "What Does A Gait Analysis Show?",
    answer:
      "It shows how you move through each step, including foot strike, stride length, alignment, pressure distribution, and the movement patterns that may be contributing to pain or injury."
  },
  {
    question: "Can Gait Analysis Help With Plantar Fasciitis?",
    answer:
      "Yes. It can help show whether overpronation, arch mechanics, or other loading patterns are increasing strain on the plantar fascia."
  },
  {
    question: "Do I Need To Run On A Treadmill For A Gait Analysis?",
    answer:
      "Not always. Some patients only need walking gait analysis. Others, especially runners, benefit from treadmill-based running analysis."
  },
  {
    question: "Can Gait Analysis Tell Me If I Need Orthotics?",
    answer:
      "It can help show whether support, pressure redistribution, or improved control may make movement more comfortable and reduce stress on the same tissues."
  },
  {
    question: "Can Gait Analysis Help Prevent Injuries?",
    answer:
      "It can help identify movement patterns that increase injury risk, especially in runners and active patients dealing with repetitive overuse."
  },
  {
    question: "Can Gait Analysis Improve Running Performance?",
    answer:
      "Yes. In some cases, it helps improve running efficiency, reduce wasted motion, and support better running mechanics."
  },
  {
    question: "What Shoes Should I Bring To My Appointment?",
    answer:
      "Bring the shoes you wear most often, plus your running shoes if symptoms show up during training."
  },
  {
    question: "Is There An Additional Cost For Gait Analysis?",
    answer:
      "The cost of gait analysis can vary depending on whether it is part of a broader assessment and what level of review is needed. We can explain that during scheduling or at your initial appointment. You can also review our insurance and financing options."
  }
];

const sectionNavItems = [
  { id: "gait-overview", label: "Overview" },
  { id: "gait-about", label: "What Is It?" },
  { id: "gait-benefits", label: "Benefits" },
  { id: "gait-types", label: "Types" },
  { id: "gait-results", label: "Results" },
  { id: "gait-candidates", label: "Candidates" },
  { id: "gait-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "gait-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function GaitAnalysisPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("gait-overview");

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
          aria-label="Gait analysis page sections"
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

      <section className="service-hero" id="gait-overview">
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

            <h1 className="capitalize-text">Gait Analysis</h1>

            <p>
              Every step tells a story. At Florida Foot Institute, Regenerative Foot and Ankle Medicine, our podiatrists in
              Florida use gait analysis to spot subtle inefficiencies in
              stride, alignment, and foot mechanics before small problems become
              harder to ignore.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS GAIT ANALYSIS?
      ===================================================== */}

      <section className="intro-section" id="gait-about">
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
            <span className="eyebrow">EVERY STEP TELLS A STORY</span>

            <h2 className="capitalize-text">What Is Gait Analysis?</h2>

            <p>
              Gait analysis is a detailed assessment of how you walk or run,
              used to study movement patterns, foot strike, posture, alignment,
              and the mechanics that may be contributing to pain, injury, or
              inefficient movement.
            </p>

            <p>
              In podiatric medicine, gait analysis helps us understand how the
              body moves through the full gait cycle—how one foot loads, how the
              other follows, how force transfers, and where extra stress may be
              building. Depending on your symptoms and goals, an appointment may
              include visual observation, treadmill assessment, running gait
              analysis, pressure measurement systems, video review, or advanced
              biomechanical analysis.
            </p>

            <a href="#gait-types" className="text-link">
              Explore Types of Gait Analysis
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

            <h2 className="capitalize-text">Clinical Assessment Overview</h2>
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
          WHY RECOMMEND GAIT ANALYSIS? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="gait-benefits">
        <div className="split-image">
          <motion.img
            src={IMAGES.walking}
            alt="Runner undergoing gait analysis"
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
          <span className="eyebrow">BENEFITS &amp; PURPOSE</span>

          <h2 className="capitalize-text">
            Why Would A Podiatrist Recommend Gait Analysis?
          </h2>

          <p>
            A podiatrist may recommend gait analysis when symptoms seem tied to
            the way you move—including heel pain, plantar fasciitis, recurrent
            ankle sprains, Achilles tendonitis, forefoot overload, runner’s
            knee, shin splints, IT band syndrome, or recurring sports injuries.
          </p>

          <p>
            It’s also valuable when symptoms are still mild, such as uneven shoe
            wear, instability on one side, or wanting to reduce injury risk
            before increasing training mileage. Identifying issues in cadence,
            stride length, posture, and ground contact early helps prevent
            bigger problems later.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          WHAT DOES GAIT ANALYSIS EVALUATE? (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">BIOMECHANICAL EVALUATION</span>

            <h2 className="capitalize-text">
              What Does Gait Analysis Evaluate?
            </h2>

            <p>
              A good gait analysis looks beyond the naked eye view of someone
              walking across a room—studying how your body moves from one step
              to the next and how force is distributed during the gait cycle.
            </p>
          </motion.div>

          <div className="options-grid">
            {evaluationMetrics.map((item, index) => (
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
          TYPES OF GAIT ANALYSIS (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="gait-types">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">ASSESSMENT METHODS</span>

            <h2 className="capitalize-text">
              What Types Of Gait Analysis Are There?
            </h2>

            <p>
              Different patients need different types of gait analysis. The
              right approach depends on symptoms, activity level, and what we
              are trying to understand.
            </p>
          </motion.div>

          <div className="diagnosis-grid">
            {gaitTypes.map((type) => (
              <div key={type.title}>
                <h3 className="capitalize-text">{type.title}</h3>
                <p>{type.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CONDITIONS (CENTER SECTION + SYMPTOM GRID)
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
          <span className="eyebrow">CONDITIONS EXPLAINED</span>

          <h2 className="capitalize-text">
            What Conditions Can Gait Analysis Help Diagnose Or Explain?
          </h2>

          <p>
            Most running injuries develop through repetition rather than one
            dramatic event. Gait analysis adds essential context when a
            condition is tied to repetitive loading or inefficient mechanics.
          </p>
        </motion.div>

        <div className="symptom-grid">
          {conditionsList.map((item, index) => (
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
          SHOES & ORTHOTICS (EDITORIAL)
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
          <span className="eyebrow">PRACTICAL APPLICATIONS</span>

          <h2 className="capitalize-text">
            Can Gait Analysis Help With Shoes And Orthotics?
          </h2>

          <p>
            <strong>Shoe Recommendations:</strong> Gait analysis helps match
            running and everyday shoes to your arch type, pronation pattern,
            foot strike, and support needs so your footwear works with your
            mechanics instead of against them.
          </p>

          <p>
            <strong>When Orthotics Make Sense:</strong> Orthotics aren’t
            automatic. We recommend them when the assessment shows that extra
            support can help reduce stress, improve alignment, control excessive
            motion, or redistribute pressure during the gait cycle.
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
            alt="Gait analysis for shoe recommendations and custom orthotics"
          />
        </motion.div>
      </section>

      {/* =====================================================
          WHAT HAPPENS AFTER & PREPARATION (RECOVERY SECTION)
      ===================================================== */}

      <section className="recovery-section" id="gait-results">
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
            alt="Turning gait analysis results into an action plan"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">RESULTS &amp; NEXT STEPS</span>

          <h2 className="capitalize-text">
            What Happens After A Gait Analysis?
          </h2>

          <p>
            Gait analysis results are only useful if they lead to a clear plan.
            Depending on what we find, your next steps may include:
          </p>

          <ul className="check-list" style={{ marginBottom: "28px" }}>
            {nextStepItems.map((item) => (
              <li key={item}>
                <span />
                {item}
              </li>
            ))}
          </ul>

          <p>
            <strong>How to Prepare:</strong> Bring your most-worn shoes,
            running shoes (if applicable), any current orthotics, and prior
            imaging. Wear comfortable clothes that make movement easy.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          THE APPOINTMENT & CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="gait-candidates"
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
          <span className="eyebrow">CANDIDATES &amp; APPOINTMENT</span>

          <h2 className="capitalize-text">
            Am I A Candidate For Gait Analysis?
          </h2>

          <p>
            A Florida gait analysis appointment starts with listening to your
            symptoms, history, activity level, and footwear—followed by
            walking or running observation and a plain-language summary of
            findings. You may be a good candidate if:
          </p>

          <ul className="check-list" style={{ marginBottom: "20px" }}>
            {candidateItems.map((item) => (
              <li key={item}>
                <span />
                {item}
              </li>
            ))}
          </ul>

          <p>
            If there is concern for fracture, severe acute injury, arthritis, or
            a neurologic condition, gait analysis may be paired with imaging or a
            broader diagnostic workup.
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
            alt="Podiatrist explaining gait analysis results"
          />
        </motion.div>
      </section>

      {/* =====================================================
          LIMITS & VS. RUNNING STORE (RESULTS BANNER)
      ===================================================== */}

      <section className="results-section">
        <div
          className="results-bg"
          style={{
            backgroundImage: `url(${IMAGES.consultation})`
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
            <span className="eyebrow">CLINICAL CONTEXT</span>

            <h2 className="capitalize-text">
              Gait Analysis Vs. A Running Store Assessment
            </h2>

            <p>
              While gait analysis reveals vital details about movement patterns,
              loading, and compensations, it does not replace a full clinical
              exam—findings must always be interpreted in context by a doctor.
            </p>

            <p>
              A running store assessment is fine for general retail shoe
              guidance, whereas a clinical gait analysis at Florida Foot Institute, Regenerative Foot and Ankle Medicine
              focuses on diagnosis, injury, pain, biomechanics, and treatment—
              helping you solve the root cause rather than just swapping shoes.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          PREPARATION CHECKLIST (CENTER SECTION)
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
          <span className="eyebrow">PREPARE FOR YOUR VISIT</span>

          <h2 className="capitalize-text">
            How Should I Prepare For A Gait Analysis?
          </h2>
        </motion.div>

        <div className="symptom-grid">
          {preparationItems.map((item, index) => (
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
              <h3>{item}</h3>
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
            Schedule A Gait Analysis Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices to understand how
            your stride affects your comfort, injury risk, and performance.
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

      <section className="faq-section" id="gait-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">
              FREQUENTLY ASKED QUESTIONS ABOUT GAIT ANALYSIS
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

      {/* <section className="locations-section" id="gait-locations">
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
