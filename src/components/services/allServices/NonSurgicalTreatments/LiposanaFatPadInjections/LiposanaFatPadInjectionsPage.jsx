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
  ["01", "Treatment Type", "Minimally invasive tissue augmentation"],
  ["02", "Material", "Donated human adipose tissue"],
  ["03", "Common Areas", "Ball of the foot and heel"],
  [
    "04",
    "Concerns Treated",
    "Fat pad loss, metatarsalgia, heel pain, and recurrent painful calluses"
  ],
  ["05", "Anesthesia", "Local anesthetic"],
  [
    "06",
    "Downtime",
    "Limited, with temporary pressure and activity restrictions"
  ],
  [
    "07",
    "Results",
    "Immediate cushioning with continued tissue integration"
  ],
  ["08", "Locations", "Midtown and Florida"]
];

const symptomItems = [
  "Feeling as though you are walking on bone",
  "Burning or aching in the ball of the foot",
  "Pain directly beneath the heel",
  "Tenderness over the metatarsal heads",
  "Recurrent callus formation",
  "Discomfort in thin-soled shoes or high heels",
  "Reduced tolerance for walking or standing"
];

const benefitItems = [
  "Restores cushioning beneath the foot",
  "Uses real human adipose tissue",
  "Requires no fat harvesting or liposuction",
  "Contains no synthetic filler material",
  "Provides structural support without major surgery",
  "May reduce pain during standing and walking",
  "Can improve comfort in shoes",
  "May protect skin over prominent bones",
  "Involves minimal downtime",
  "Can be combined with custom orthotics and conservative care"
];

const comparisonOptions = [
  {
    title: "Liposana vs. Custom Orthotics",
    text: "Custom orthotics redistribute pressure from outside the foot. Liposana restores volume inside an area where natural cushioning has been lost. Many patients benefit from using both."
  },
  {
    title: "Liposana vs. Synthetic Fillers",
    text: "Synthetic fillers use manufactured materials to add volume. Liposana uses donated human adipose and is intended for structural tissue repair and cushioning."
  },
  {
    title: "Liposana vs. Autologous Fat Transfer",
    text: "Autologous fat transfer uses liposuction to harvest fat from the patient’s own body before placing it in the foot. Liposana is supplied ready to use and does not require a donor-site procedure."
  },
  {
    title: "Liposana vs. Cortisone",
    text: "Cortisone reduces inflammation but does not restore cushioning. It may be inappropriate when thin or weakened tissue is central to the problem."
  },
  {
    title: "Liposana vs. Surgery",
    text: "Liposana replaces soft tissue without changing the bones. Surgery may be necessary when a deformity or prominent bone continues to create severe pressure."
  }
];

const faqItems = [
  {
    question: "Is Liposana made from my own fat?",
    answer:
      "No. Liposana uses donated human adipose tissue. It does not require liposuction or fat harvesting from another part of your body."
  },
  {
    question: "Can I walk immediately after a Liposana injection?",
    answer:
      "Some patients can walk after treatment with protective footwear or padding. Others need temporary weight-bearing restrictions. Your provider will give you instructions based on the treatment area."
  },
  {
    question: "Can Liposana treat both the heel and ball of the foot?",
    answer:
      "Yes, Liposana may be used for heel fat pad atrophy or fat pad loss beneath the ball of the foot when an examination confirms that inadequate cushioning is causing the symptoms."
  },
  {
    question: "Will I still need custom orthotics?",
    answer:
      "You may. Liposana restores lost padding, while custom orthotics correct pressure distribution and support the structure of the foot. Combining them may help protect the result."
  },
  {
    question: "Is Liposana the same as Leneva?",
    answer:
      "No. Liposana and Leneva are separate adipose tissue allograft products. Their formulations and product specifications should not be treated as interchangeable."
  },
  {
    question: "Is Liposana covered by insurance?",
    answer:
      "In most cases, Liposana is not covered by insurance. Fat pad restoration is often considered investigational or elective by insurance carriers so coverage varies by plan. Patients should contact their insurance provider directly to confirm their individual benefits and coverage before treatment."
  }
];

const sectionNavItems = [
  { id: "liposana-overview", label: "Overview" },
  { id: "liposana-about", label: "What Is Liposana?" },
  { id: "liposana-benefits", label: "Benefits" },
  { id: "liposana-candidates", label: "Candidates" },
  { id: "liposana-recovery", label: "Recovery" },
  { id: "liposana-results", label: "Results" },
  { id: "liposana-options", label: "Other Options" },
  { id: "liposana-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "liposana-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function LiposanaFatPadInjectionsPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("liposana-overview");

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
          aria-label="Liposana fat pad injections page sections"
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

      <section className="service-hero" id="liposana-overview">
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
              LIPOSANA FAT PAD INJECTIONS · FLORIDA, NYC
            </span>

            <h1 className="capitalize-text">
              Restoring the Cushion Beneath Your Feet
            </h1>

            <p>
              When the natural padding beneath your foot wears thin, every
              surface starts to feel harder. Liposana fat pad injections at
              Florida Foot Institute, Regenerative Foot and Ankle Medicine restore human adipose tissue where cushioning has
              been lost.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS LIPOSANA?
      ===================================================== */}

      <section className="intro-section" id="liposana-about">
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
              LIPOSANA FAT PAD RESTORATION AT Florida Foot Institute, Regenerative Foot and Ankle Medicine
            </span>

            <h2 className="capitalize-text">What Is Liposana?</h2>

            <p>
              Liposana is an off-the-shelf human adipose tissue allograft. An
              allograft uses donor tissue rather than tissue harvested from the
              patient’s own body. Qualified donors are screened, and the fat
              tissue is processed for clinical use under established
              tissue-banking and safety standards.
            </p>

            <p>
              Unlike a synthetic filler, Liposana retains the native structure
              of human adipose tissue, including its extracellular framework and
              fat cells. When placed beneath the foot, this tissue provides
              immediate cushioning and structural support in an area where the
              natural fat pad has thinned—without requiring liposuction or a
              separate harvesting procedure.
            </p>

            <a href="#liposana-options" className="text-link">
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

            <h2 className="capitalize-text">
              Liposana Fat Pad Restoration at a Glance
            </h2>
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
          WHAT IS FOOT FAT PAD ATROPHY? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist evaluating foot fat pad atrophy"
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
          <span className="eyebrow">FAT PAD ATROPHY</span>

          <h2 className="capitalize-text">What Is Foot Fat Pad Atrophy?</h2>

          <p>
            Fat pad atrophy is the thinning, deterioration, or displacement of
            the foot’s natural padding. Healthy fat pads absorb shock,
            distribute pressure, and protect the metatarsal bones, heel bone,
            nerves, blood vessels, and surrounding tissues. Forefoot fat pad
            atrophy affects the ball of the foot, while heel fat pad atrophy
            develops beneath the heel bone, often causing deep pain when
            walking barefoot or standing on hard surfaces.
          </p>

          <p>
            Fat pad loss may result from aging, repetitive impact, prolonged
            standing, high-impact exercise, previous surgery, scar tissue, or
            structural foot conditions such as high arches, bunions, and
            hammertoes.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          COMMON SYMPTOMS (CENTER SECTION + SYMPTOM GRID)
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
          <span className="eyebrow">COMMON SYMPTOMS</span>

          <h2 className="capitalize-text">
            Signs of Foot Fat Pad Loss
          </h2>
        </motion.div>

        <div className="symptom-grid">
          {symptomItems.map((item, index) => (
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
          EVALUATION & HOW IT WORKS (EDITORIAL)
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
          <span className="eyebrow">EVALUATION &amp; MECHANISM</span>

          <h2 className="capitalize-text">
            Is Fat Pad Loss Causing My Pain?
          </h2>

          <p>
            Metatarsalgia describes pain in the ball of the foot, but fat pad
            atrophy is only one possible cause—similar discomfort can come from
            Morton’s neuroma, a plantar plate injury, arthritis, sesamoiditis,
            bursitis, or stress fractures. Florida Foot Institute, Regenerative Foot and Ankle Medicine reviews your medical
            history, footwear, and daily routine, examines calluses and pressure
            points, and may use X-rays, ultrasound, or MRI to rule out other
            conditions.
          </p>

          <p>
            <strong>How Liposana Works:</strong> The added adipose tissue
            creates separation between the underlying bone and the ground,
            improving shock absorption and pressure redistribution while acting
            as a regenerative scaffold as your body remodels the tissue.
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
            src={IMAGES.consultation}
            alt="Podiatric evaluation for fat pad atrophy"
          />
        </motion.div>
      </section>

      {/* =====================================================
          POTENTIAL BENEFITS (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="liposana-benefits">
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
            What Are the Potential Benefits of Liposana?
          </h2>

          <p>
            Liposana doesn’t reposition bones or correct a structural deformity.
            Additional treatment may be necessary when a prominent metatarsal,
            bunion, hammertoe, or gait problem continues to overload the area.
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
          CANDIDATES & TREATMENT (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="liposana-candidates"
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
          <span className="eyebrow">CANDIDATES &amp; PROCEDURE</span>

          <h2 className="capitalize-text">
            Am I a Good Candidate for Liposana?
          </h2>

          <p>
            Ideal candidates have confirmed fat pad atrophy, chronic
            pressure-related pain, or recurring calluses over prominent areas of
            bone—especially when cushioned shoes, offloading pads, or custom
            orthotics provide only temporary relief. Treatment may not be
            appropriate if you have an active infection, open wound, significant
            circulation problem, uncontrolled medical condition, or another
            diagnosis. Patients with diabetes, neuropathy, or a history of foot
            ulcers require careful evaluation.
          </p>

          <p>
            <strong>During Treatment:</strong> Your podiatrist maps the
            pressure points, cleans the foot using sterile technique, and may
            administer a local anesthetic. Ready-to-use Liposana is placed
            within the tissue deficit without any donor-site procedure, followed
            by padding, a dressing, or protective footwear.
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
            src={IMAGES.procedure}
            alt="Liposana fat pad injection procedure"
          />
        </motion.div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="liposana-recovery">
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
            alt="Recovery after Liposana fat pad injection"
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

          <h2 className="capitalize-text">What Is Recovery Like?</h2>

          <p>
            Temporary tenderness, swelling, bruising, or a feeling of fullness
            can occur after treatment. Some patients can walk immediately with
            protective footwear, while others need stricter pressure or
            weight-bearing limits depending on the treated area.
          </p>

          <p>
            Running, jumping, long walks, and high-impact activities may need to
            be avoided for a short period. Supportive footwear, offloading pads,
            or custom orthotics remain important afterward to help control the
            pressure that contributed to fat pad atrophy.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Temporary tenderness, swelling, or bruising may occur</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Follow weight-bearing guidance for forefoot or heel</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Pause high-impact activity for a short period</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Continue supportive shoes or orthotics to protect results</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS & RISKS BANNER
      ===================================================== */}

      <section className="results-section" id="liposana-results">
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
            <span className="eyebrow">RESULTS &amp; LIMITATIONS</span>

            <h2 className="capitalize-text">
              How Long Do Liposana Results Last?
            </h2>

            <p>
              Liposana provides structural volume when placed, although early
              swelling can temporarily affect how the result feels. Comfort may
              continue to improve as tenderness resolves and the tissue
              integrates. There is no guaranteed duration—lasting results depend
              on foot structure, activity, footwear, healing, and continued
              pressure, and some tissue may remodel or be absorbed over time.
            </p>

            <p>
              <strong>Risks &amp; Limitations:</strong> Potential risks include
              pain, swelling, bruising, bleeding, infection, firmness,
              unevenness, tissue movement, tissue resorption, and persistent
              symptoms. Published clinical evidence for Liposana fat pad
              injections is also still developing.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          COMPARISON WITH OTHER OPTIONS (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="liposana-options">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">OTHER OPTIONS</span>

            <h2 className="capitalize-text">
              How Does Liposana Compare With Other Treatment Options?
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
            Schedule a Liposana Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices to confirm whether
            fat pad atrophy is causing your pain and explore whether Liposana
            fat pad restoration is right for you.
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

      <section className="faq-section" id="liposana-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">
              LIPOSANA FAT PAD INJECTION FAQ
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

      {/* <section className="locations-section" id="liposana-locations">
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
