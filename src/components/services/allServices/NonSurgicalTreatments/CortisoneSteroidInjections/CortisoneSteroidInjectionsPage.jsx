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
    "Severe plantar fasciitis, Morton’s neuroma, bursitis, and arthritic joint flares."
  ],
  [
    "02",
    "Treatment Type",
    "Ultrasound-guided localized injection."
  ],
  [
    "03",
    "Downtime",
    "24 to 48 hours of modified weight-bearing activity."
  ],
  [
    "04",
    "Pain Level",
    "Mild pressure (2/10) following a localized numbing agent."
  ],
  [
    "05",
    "Appointment Length",
    "20 to 30 minutes, including diagnostic imaging."
  ],
  [
    "06",
    "When Results Appear",
    "Initial numbing is immediate; steroid relief peaks between days 3 and 7."
  ],
  [
    "07",
    "How Long Results Last",
    "Typically 6 to 12 weeks, depending on your baseline joint or nerve pathology."
  ],
  [
    "08",
    "Number of Sessions",
    "Often a single application, limited to 3 or 4 annually per site to protect tissue."
  ]
];

const conditionsTreated = [
  {
    title: "Plantar Fasciitis",
    text: "This condition causes a sharp, stabbing ache on the bottom of your heel, usually worst during your first steps in the morning. The thick band of tissue under your foot develops micro-tears from constant pulling. If stretching and supportive shoes do not calm the area, an injection can rapidly reduce local heat and swelling."
  },
  {
    title: "Morton's Neuroma",
    text: "A compressed or irritated nerve between your metatarsal bones causes a severe burning sensation in the ball of your foot—often feeling like walking on a folded sock or a sharp pebble. Cortisone shots reduce inflammation around the affected area, thinning out the swollen nerve sheath so you can wear shoes comfortably."
  },
  {
    title: "Heel Bursitis",
    text: "Bursae are small, fluid-filled sacs that act as cushions between your bones and tendons. When repetitive impact or tight footwear irritates these cushions, they inflame and throb. An injection targets the interior of the bursa sac near the heel bone to drain the pressure pocket quickly."
  },
  {
    title: "Arthritic Joint Flares",
    text: "Conditions like rheumatoid arthritis or osteoarthritis can cause severe joint inflammation in the midfoot or the big toe joint. Delivering medication directly into the joint capsule provides targeted pain relief that helps stabilize your daily stride."
  }
];

const benefitItems = [
  [
    "01",
    "Direct Treatment Delivery",
    "The solution bypasses your digestive tract entirely, delivering high-potency medication straight to the source of your pain."
  ],
  [
    "02",
    "Rapid Relief from Discomfort",
    "Most patients experience a significant drop in baseline swelling and throbbing within a few days of the procedure."
  ],
  [
    "03",
    "Clearer Diagnostic Answers",
    "If the local anesthetic in the injection immediately eliminates your symptoms, it confirms the exact anatomical location of your problem."
  ],
  [
    "04",
    "Support for Active Recovery",
    "Lowering your acute pain creates a perfect window to comfortably participate in physical therapy and mechanical rehabilitation."
  ]
];

const structuralRisks = [
  {
    title: "The Risk of Fat Pad Atrophy",
    text: "The bottom of your heel and the ball of your foot rely on a specialized, thick layer of adipose tissue to absorb shock on hard city surfaces. Repeated steroid injections or poorly placed fluid can degrade these protective fat cells, creating a permanent structural deficit."
  },
  {
    title: "Tendon Weakening",
    text: "High concentrations of corticosteroids can temporarily interfere with local collagen synthesis, leading to potential tendon weakening near areas like the Achilles or posterior tibial tendon. Our team uses alternative non-invasive protocols for chronic tendon issues to keep tissue safe."
  },
  {
    title: "Cartilage Damage",
    text: "Within a joint capsule, excessive steroid injections can accelerate cartilage damage over time. Our physicians strictly monitor how many injections a single site receives over a calendar year to prevent premature degradation of joint surfaces."
  }
];

const preparationSteps = [
  "Review Your Medical History: Inform your provider about all current medications, especially blood thinners like aspirin or Coumadin.",
  "Monitor Health Changes: Let us know if you have any signs of an active infection, a cold, or an open scratch on your foot before your appointment.",
  "Plan Your Footwear: Wear or bring a supportive, flat sneaker with plenty of room. Avoid tight dress shoes, narrow boots, or high heels.",
  "Organize Your Travel: Arrange a direct path home that minimizes unnecessary walking or stair navigation immediately after the visit."
];

const alternativeComparisons = [
  {
    title: "Cortisone vs. Custom Orthotics",
    text: "Cortisone injections are designed to chemically suppress active inflammation and reduce pain quickly. Custom orthotics are structural inserts built from a 3D scan of your foot that permanently change your walking mechanics, taking physical pressure off vulnerable bone and tissue structures so injuries do not happen again."
  },
  {
    title: "Cortisone vs. Extracorporeal Shockwave Therapy (EPAT)",
    text: "Cortisone uses a chemical compound to stop swelling instantly, but carries strict limits on usage to protect your tissue. EPAT is a non-invasive treatment that uses acoustic sound waves to physically stimulate blood flow and spark cellular repair in damaged tissue—an excellent option for chronic conditions."
  }
];

const faqItems = [
  {
    question: "How much do cortisone shots cost in NYC?",
    answer:
      "Pricing reflects the complexity of your evaluation and whether we need to use ultrasound imaging to place the medicine accurately. Florida Foot Institute, Regenerative Foot and Ankle Medicine accepts most PPO insurance plans and Medicare. Our team checks your specific benefits before you arrive, so you know exactly what to expect with what may be covered by insurance and what will be paid out of pocket."
  },
  {
    question: "How many cortisone shots can you safely get in your foot?",
    answer:
      "To protect the integrity of your soft tissues and prevent fat pad atrophy, our physicians generally limit treatments to three or four injections in a single anatomical site over a twelve-month period. Spacing out your sessions gives the local collagen structures time to rest and recover between doses."
  },
  {
    question: "Can I walk immediately after receiving a foot steroid injection?",
    answer:
      "Yes, you can stand and walk out of our office on your own. However, because the local anesthetic masks your normal pain boundaries, you should limit your movement to essential walking for the first 24 to 48 hours to prevent accidental strain on the healing tissue."
  },
  {
    question:
      "How long does it take for a cortisone injection to work on plantar fasciitis?",
    answer:
      "While the local anesthetic component provides a brief window of numbness for a few hours, it will fade. The actual steroid component requires two to five days to actively shut down the inflammatory pathways. Most patients notice a significant drop in their baseline morning heel pain around the one-week mark."
  },
  {
    question: "Will a cortisone shot cause permanent nerve damage?",
    answer:
      "When administered by a board-certified specialist using real-time ultrasound guidance, the risk of direct nerve damage is extremely low. The visualization screen allows the doctor to see the exact location of nearby digital nerves, ensuring the needle tip bypasses sensitive pathways completely."
  },
  {
    question: "Can a steroid shot cause an infection inside the joint?",
    answer:
      "Any procedure that punctures the skin carries a very small baseline risk of introducing bacteria into deep tissue structures. We mitigate this risk by using strict sterile preparation protocols and single-dose medical vials. If you notice increasing redness, swelling, or a fever a few days after your visit, contact our office immediately for an evaluation."
  },
  {
    question: "What happens if the cortisone injection doesn't relieve my pain?",
    answer:
      "If an ultrasound-guided injection fails to reduce your symptoms after two weeks, it provides valuable diagnostic information. It typically indicates that chronic structural changes, such as a high-grade tear or long-term nerve thickening, are present. In these advanced cases, our team will pivot your treatment plan toward alternative solutions, including regenerative medicine or minimally invasive surgical repair."
  }
];

const sectionNavItems = [
  { id: "cortisone-overview", label: "Overview" },
  { id: "cortisone-about", label: "What Is It?" },
  { id: "cortisone-glance", label: "At A Glance" },
  { id: "cortisone-conditions", label: "Conditions" },
  { id: "cortisone-benefits", label: "Benefits" },
  { id: "cortisone-candidates", label: "Candidates" },
  { id: "cortisone-risks", label: "Structural Risks" },
  { id: "cortisone-recovery", label: "Recovery" },
  { id: "cortisone-results", label: "Results" },
  { id: "cortisone-alternatives", label: "Alternatives" },
  { id: "cortisone-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "cortisone-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function CortisoneSteroidInjectionsPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("cortisone-overview");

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
          aria-label="Cortisone steroid injections page sections"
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

      <section className="service-hero" id="cortisone-overview">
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
              CORTISONE STEROID INJECTIONS · FLORIDA, NYC
            </span>

            <h1 className="capitalize-text">
              Quiet the Pain. Reclaim Your Pace.
            </h1>

            <p>
              Navigating New York City with foot pain can be a nightmare. At
              Florida Foot Institute, Regenerative Foot and Ankle Medicine, we use ultrasound-guided cortisone injections to
              deliver rapid relief right where the pain originates so you can
              step back out without constant pain.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule A Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT ARE CORTISONE STEROID INJECTIONS?
      ===================================================== */}

      <section className="intro-section" id="cortisone-about">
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
              CORTISONE STEROID INJECTIONS AT Florida Foot Institute, Regenerative Foot and Ankle Medicine
            </span>

            <h2 className="capitalize-text">
              What Are Cortisone Steroid Injections for the Foot?
            </h2>

            <p>
              Corticosteroid injections, commonly called cortisone or steroid
              injections, can help relieve heel pain, arthritis, tendonitis,
              and other foot conditions. They are targeted anti-inflammatory
              treatments delivered directly into damaged or swollen foot and
              ankle tissue using a high-potency corticosteroid compound to
              rapidly shut down local chemical pathways that trigger severe
              swelling, heat, and throbbing pain.
            </p>

            <p>
              The medication does not serve as a long-term structural cure.
              Instead, it’s an immediate reset switch for localized tissue
              irritation—dropping baseline swelling inside tight anatomical
              spaces to break the cycle of chronic irritation and provide a
              window of physical relief.
            </p>

            <a href="#cortisone-glance" className="text-link">
              View Treatment At A Glance
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          AT A GLANCE (BENEFITS GRID)
      ===================================================== */}

      <section className="benefits-section" id="cortisone-glance">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">AT A GLANCE</span>

            <h2 className="capitalize-text">Clinical Standard Overview</h2>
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
          CONDITIONS TREATED (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="cortisone-conditions">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">CONDITIONS TREATED</span>

            <h2 className="capitalize-text">
              What Foot and Ankle Conditions Can Cortisone Treat?
            </h2>

            <p>
              Structural issues in the feet often cause secondary inflammatory
              damage, and the soft tissue pays the price. Our team uses
              localized steroid therapy to address several conditions:
            </p>
          </motion.div>

          <div className="options-grid">
            {conditionsTreated.map((item, index) => (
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
          <span className="eyebrow">INSIDE THE TISSUE</span>

          <h2 className="capitalize-text">
            How Do Steroid Injections Work Inside the Tissue?
          </h2>

          <p>
            Cortisone is a synthetic version of cortisol, a natural hormone
            produced by your adrenal gland. When an isolated foot joint or
            tendon is constantly aggravated by hard pavement, local tissues
            become overwhelmed by inflammatory chemicals.
          </p>

          <p>
            Injecting a highly concentrated corticosteroid directly into the
            affected area delivers an intense anti-inflammatory effect that oral
            medications cannot match. It intercepts inflammatory signals at a
            cellular level, halts the production of swelling agents, thins fluid
            buildup around compressed nerves, and works precisely where distress
            originates without exposing the rest of your body to high systemic
            doses.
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
            alt="Ultrasound-guided localized cortisone steroid injection"
          />
        </motion.div>
      </section>

      {/* =====================================================
          BENEFITS GRID
      ===================================================== */}

      <section className="benefits-section" id="cortisone-benefits">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">BENEFITS</span>

            <h2 className="capitalize-text">
              What Are the Benefits of Localized Steroid Therapy?
            </h2>
          </motion.div>

          <div className="benefits-grid">
            {benefitItems.map(([number, title, text], index) => (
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
                  delay: (index % 2) * 0.06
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
          CANDIDATES (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="cortisone-candidates">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist evaluating a patient for a cortisone injection"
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

          <h2 className="capitalize-text">
            Am I a Candidate for a Foot Cortisone Injection?
          </h2>

          <p>
            <strong>Good Candidates:</strong> Ideal candidates are dealing with
            sharp, severe pain that actively disrupts daily movement, sleep, or
            work routines—especially if rest, ice, and footwear changes have
            failed after several weeks or swelling blocks long-term healing
            exercises.
          </p>

          <p>
            <strong>Who Is Not a Good Fit:</strong> We do not recommend this
            treatment for people with active foot infections, open wounds, or
            skin breakdown near the injection site. Patients with poorly
            controlled diabetes must use caution due to temporary blood sugar
            increases. Major structural tears or long-term nerve damage lasting
            over a year typically require mechanical or surgical options.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          STRUCTURAL RISKS (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="cortisone-risks">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">MEDICAL TRANSPARENCY</span>

            <h2 className="capitalize-text">
              The Structural Risks: Fat Pad Atrophy &amp; Tissue Weakening
            </h2>

            <p>
              While cortisone shots are an exceptional tool for managing acute
              inflammation, frequent or poorly placed injections carry specific
              mechanical consequences that can affect long-term mobility.
            </p>
          </motion.div>

          <div className="diagnosis-grid">
            {structuralRisks.map((risk) => (
              <div key={risk.title}>
                <h3 className="capitalize-text">{risk.title}</h3>
                <p>{risk.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          PREPARATION (CENTER SECTION + SYMPTOM GRID)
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
          <span className="eyebrow">PREPARATION</span>

          <h2 className="capitalize-text">
            How Should I Prepare for My Injection?
          </h2>

          <p>
            Follow a few simple steps to ensure your appointment goes smoothly
            and safely.
          </p>
        </motion.div>

        <div className="symptom-grid">
          {preparationSteps.map((step, index) => (
            <motion.div
              key={step}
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
              <h3>{step}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          THE APPOINTMENT (EDITORIAL REVERSE)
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
          <span className="eyebrow">REAL-TIME PRECISION</span>

          <h2 className="capitalize-text">
            What Is a Cortisone Injection Appointment Like?
          </h2>

          <p>
            First, we review your medical history and check your foot to make
            sure the skin is healthy. We do not perform blind injections based
            on guesswork—instead, we use real-time ultrasound imaging to see
            internal structures and guide treatment with absolute precision.
          </p>

          <p>
            We mix the steroid with a local numbing medication. After a brief,
            stinging pinch from a tiny needle, the process simply feels like dull
            pressure. The injection itself takes less than two minutes. We apply
            a small bandage, and you are ready to walk out on your own.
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
            alt="Ultrasound-guided cortisone injection appointment at Florida Foot Institute, Regenerative Foot and Ankle Medicine"
          />
        </motion.div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="cortisone-recovery">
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
            alt="Recovery after a foot cortisone steroid injection"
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

          <h2 className="capitalize-text">
            Recovery After a Foot Steroid Injection
          </h2>

          <p>
            The local anesthetic provides an immediate window of numbness for
            roughly four to six hours. Resist the urge to test the limits of
            your foot while it masks your normal boundaries.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>
                <strong>Immediate Downtime:</strong> Limit walking to essential
                movement for the first 24 to 48 hours.
              </span>
            </div>
            <div>
              <strong>02</strong>
              <span>
                <strong>Managing a Cortisone Flare:</strong> If temporary
                irritation occurs within 12–36 hours, apply a cloth-wrapped ice
                pack for 15 minutes at a time.
              </span>
            </div>
            <div>
              <strong>03</strong>
              <span>
                <strong>Activity Restrictions:</strong> Keep the site clean and
                dry for 24 hours; avoid running, heavy workouts, or rushing up
                stairs for 3 to 5 days, and skip hot tubs or pools until closed.
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS & TIMELINE (RESULTS BANNER)
      ===================================================== */}

      <section className="results-section" id="cortisone-results">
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
            <span className="eyebrow">RELIEF TIMELINE</span>

            <h2 className="capitalize-text">
              When Will I Feel Relief and How Long Does It Last?
            </h2>

            <p>
              Genuine anti-inflammatory relief begins between the second and
              fifth days, peaking around the one-week mark. For acute bursitis
              or an early-stage nerve issue, a single precision injection can
              settle the problem for several months.
            </p>

            <p>
              For advanced arthritic conditions or long-term plantar fasciitis,
              the low-pain state typically lasts between 6 and 12 weeks—creating
              a critical therapeutic window to introduce supportive care that
              keeps pain from returning once the medication fades.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          CORTISONE VS. ALTERNATIVES (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="cortisone-alternatives">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">COMPARE OPTIONS</span>

            <h2 className="capitalize-text">
              Cortisone vs. Alternative Options
            </h2>

            <p>
              Understanding your choices is essential for making informed
              decisions about your long-term foot health.
            </p>
          </motion.div>

          <div className="options-grid">
            {alternativeComparisons.map((item, index) => (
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
            WHY CHOOSE Florida Foot Institute, Regenerative Foot and Ankle Medicine
          </span>

          <h2 className="capitalize-text">Reclaim Your Stride</h2>

          <p>
            By combining specialized anatomical knowledge with advanced
            ultrasound guidance, our board-certified Florida podiatrists
            deliver medication precisely while protecting your fat pads and
            vital tendons. Schedule your appointment today to clear your pain
            path and move forward with clarity.
          </p>

          <button className="gold-button" type="button">
            Schedule A Consultation
            <ArrowRight size={17} />
          </button>
        </motion.div>
      </section>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <section className="faq-section" id="cortisone-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h2 className="capitalize-text">
              Questions about Foot Cortisone Shots.
            </h2>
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

      {/* <section className="locations-section" id="cortisone-locations">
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
