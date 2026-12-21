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

const symptomItems = [
  [
    "01",
    "Heel Pain",
    "The hallmark symptom of Plantar Fasciitis is pain in the heel, typically felt at the bottom of the foot. This pain may be sharp or dull and is often most intense with the first steps in the morning or after prolonged periods of rest."
  ],
  [
    "02",
    "Arch Pain",
    "Along with heel pain, individuals with Plantar Fasciitis may experience discomfort or pain in the arch of the foot."
  ],
  [
    "03",
    "Morning Pain",
    "Many people with Plantar Fasciitis experience significant pain upon taking the first steps out of bed in the morning. This is due to the tightening of the plantar fascia overnight."
  ],
  [
    "04",
    "Pain After Rest",
    "Pain and stiffness in the heel and arch may also occur after prolonged periods of rest, such as sitting or standing for extended periods."
  ],
  [
    "05",
    "Increased Pain with Activity",
    "Activities that place stress on the feet, such as walking, running, or standing for long periods, can exacerbate the pain associated with Plantar Fasciitis."
  ],
  [
    "06",
    "Stiffness",
    "Stiffness and limited range of motion in the foot, particularly in the morning or after periods of rest, are common symptoms of Plantar Fasciitis."
  ],
  [
    "07",
    "Swelling or Tenderness",
    "Some individuals may experience swelling or tenderness in the heel area, especially after physical activity or prolonged standing."
  ]
];

const conservativeTreatments = [
  {
    title: "Plantar Fascia-Specific Stretching Techniques",
    text: "Targeted stretching exercises designed to alleviate tension and improve flexibility in the plantar fascia can help reduce heel pain and promote healing."
  },
  {
    title: "Anti-Inflammatory Medication",
    text: "Nonsteroidal anti-inflammatory drugs (NSAIDs) may be prescribed to reduce inflammation and alleviate pain associated with heel pain."
  },
  {
    title: "Physical Therapy",
    text: "Our comprehensive physical therapy programs may incorporate specialized techniques such as the Graston Technique to address inflammation and improve tissue healing."
  },
  {
    title: "Recommended Shoe Gear",
    text: "We offer personalized recommendations for both dress and athletic footwear tailored to each patient's foot type, body composition, and activity level to provide optimal support and comfort."
  },
  {
    title: "Custom Orthotic Devices",
    text: "Utilizing state-of-the-art laser scanning technology, we create custom orthotic devices designed to fit seamlessly into dress or athletic shoes. These orthotics help distribute pressure evenly across the feet, correct underlying structural abnormalities, and provide long-term support and stability."
  },
  {
    title: "Injection Therapy",
    text: "In some cases, injection therapy may be recommended to help reduce inflammation and alleviate pain, providing targeted relief for individuals with persistent heel pain."
  }
];

const advancedOptions = [
  {
    title: "EPAT (Shockwave Therapy)",
    text: "Extracorporeal Pulse Activation Technology (EPAT®) stimulates healing and reduces chronic inflammation without surgery.",
    link: "/epat"
  },
  {
    title: "Regenerative Medicine",
    text: "Targeted regenerative medicine injections designed to accelerate tissue recovery and promote long-term healing.",
    link: "/regenerative-medicine"
  },
  {
    title: "Minimally Invasive Tendon Repair",
    text: "Removes painful scar tissue associated with chronic plantar fasciitis using a small incision with no stitches required.",
    link: "/minimally-invasive-tendon-repair"
  }
];

const faqItems = [
  {
    question: "Is Plantar Fasciitis common?",
    answer:
      "Plantar Fasciitis is a prevalent condition affecting millions of individuals worldwide. It is one of the most common causes of heel pain and can impact people of all ages and activity levels."
  },
  {
    question:
      "What are the risks associated with Plantar Fasciitis treatment?",
    answer:
      "While treatment for Plantar Fasciitis is generally safe and effective, there are minimal risks associated with certain procedures, such as surgical interventions or injection therapy. Potential risks may include infection, nerve damage, or allergic reactions to medications."
  },
  {
    question: "Is there a permanent solution to Plantar Fasciitis?",
    answer:
      "For many individuals, Plantar Fasciitis can be effectively managed, and symptoms can be alleviated with appropriate treatment. However, achieving a permanent resolution may require ongoing preventive measures and lifestyle modifications to prevent the recurrence of symptoms."
  },
  {
    question: "Will Plantar Fasciitis go away on its own?",
    answer:
      "In some cases, mild cases of Plantar Fasciitis may improve with rest, stretching exercises, and supportive footwear. However, chronic or severe cases often require targeted treatment to alleviate symptoms and promote healing."
  },
  {
    question: "Will my insurance cover Plantar Fasciitis treatment?",
    answer:
      "Insurance coverage for Plantar Fasciitis treatment varies depending on your specific insurance plan and the treatment modalities recommended by your healthcare provider. It is advisable to check with your insurance provider to understand your coverage options and any potential out-of-pocket expenses associated with treatment."
  }
];

const sectionNavItems = [
  { id: "pf-overview", label: "Overview" },
  { id: "pf-about", label: "What Is Plantar Fasciitis?" },
  { id: "pf-symptoms", label: "Symptoms" },
  { id: "pf-benefits", label: "Benefits" },
  { id: "pf-candidates", label: "Ideal Candidates" },
  { id: "pf-treatment", label: "Treatment" },
  { id: "pf-recovery", label: "Recovery" },
  { id: "pf-faq", label: "FAQs" },
  { id: "pf-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function PlantarFasciitisTreatmentPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("pf-overview");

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
          aria-label="Plantar fasciitis treatment page sections"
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

      <section className="service-hero" id="pf-overview">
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

            <h1 className="capitalize-text">Plantar Fasciitis Treatment</h1>

            <p>
              Pain in the arch and heel is very common, affecting nearly 2
              million Americans each year. Miguel Cunha, DPM, and the physicians
              at Florida Foot Institute, Regenerative Foot and Ankle Medicine treat patients across Downtown, Midtown, and
              greater Florida.
            </p>

            <a href="#consultation" className="gold-button">
              Get Your Foot Care Today
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT CAUSES ARCH AND HEEL PAIN?
      ===================================================== */}

      <section className="intro-section" id="pf-about">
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
            <span className="eyebrow">UNDERSTANDING HEEL PAIN</span>

            <h2 className="capitalize-text">What Causes Arch and Heel Pain?</h2>

            <p>
              The reasons for this discomfort, commonly referred to as Plantar
              Fasciitis, are diverse, ranging from straightforward mechanical
              issues to complex metabolic conditions. Among the primary
              contributors to Plantar Fasciitis is an irregular foot structure,
              such as flat or high-arched feet, along with the use of
              unsupportive footwear on hard, flat surfaces, or obesity, all of
              which can trigger discomfort in the arch and heel. Additionally,
              conditions like Plantar Fasciitis, Achilles tendonitis, arthritis,
              or stress fractures can exacerbate heel pain.
            </p>

            <p>
              Given the multitude of potential causes, individuals experiencing
              symptoms of Plantar Fasciitis in New York City are encouraged to
              reach out to Florida Foot Institute, Regenerative Foot and Ankle Medicine. Through a thorough evaluation,
              accurate diagnosis, and tailored treatment, we aim to address the
              root cause of your discomfort and provide you with optimal care.
            </p>

            <a href="#pf-treatment" className="text-link">
              Explore Treatment Options
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          WHAT IS PLANTAR FASCIITIS? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist evaluating Plantar Fasciitis"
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
          <span className="eyebrow">WHAT IS PLANTAR FASCIITIS?</span>

          <h2 className="capitalize-text">
            Inflammation Along the Underside of the Foot
          </h2>

          <p>
            One of the primary causes of heel pain is Plantar Fasciitis, a
            prevalent condition that impacts the underside of the foot.
          </p>

          <p>
            Plantar Fasciitis involves inflammation of the plantar fascia, a
            band of tissue extending from the heel to the toes. Initially, the
            fascia becomes irritated, leading to subsequent inflammation and
            resultant heel pain. Characteristic symptoms include morning
            discomfort and pain following periods of rest, which may escalate to
            persistent pain over time. As the condition progresses, individuals
            may experience heel pain even while not bearing weight, further
            impacting daily activities and mobility.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          SYMPTOMS (BENEFITS GRID)
      ===================================================== */}

      <section className="benefits-section" id="pf-symptoms">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">SYMPTOMS</span>

            <h2 className="capitalize-text">
              What Are the Symptoms of Plantar Fasciitis?
            </h2>

            <p>Plantar Fasciitis often presents with the following symptoms:</p>
          </motion.div>

          <div className="benefits-grid">
            {symptomItems.map(([number, title, text], index) => (
              <motion.div
                className={`benefit-card ${
                  index === symptomItems.length - 1 ? "benefit-card-wide" : ""
                }`}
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
          BENEFITS (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="pf-benefits">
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
          <span className="eyebrow">BENEFITS</span>

          <h2 className="capitalize-text">
            Benefits of Treating Plantar Fasciitis
          </h2>

          <p>
            By targeting the root cause of Plantar Fasciitis—such as
            inflammation of the plantar fascia—treatment can reduce pain levels,
            ease foot stiffness, and restore your mobility so you can pursue an
            active lifestyle with confidence.
          </p>

          <p>
            If left untreated, Plantar Fasciitis can cause changes in your
            posture and gait, potentially leading to secondary issues such as
            knee, hip, or back pain. Addressing heel pain promptly helps
            mitigate those risks and promotes long-term foot health, often
            through non-surgical options with minimal downtime.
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
            src={IMAGES.walking}
            alt="Restoring comfortable walking after Plantar Fasciitis treatment"
          />
        </motion.div>
      </section>

      {/* =====================================================
          IDEAL CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="pf-candidates"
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

          <h2 className="capitalize-text">
            Am I a Candidate for Plantar Fasciitis Treatment?
          </h2>

          <p>
            If you are experiencing persistent pain in your heel that is
            interfering with your daily activities, you might be a good
            candidate for treatment for Plantar Fasciitis. Your eligibility will
            depend on your overall health status, the severity of your symptoms,
            and how you have responded to previous treatments.
          </p>

          <p>
            Age is not necessarily a factor, but if you have severe allergies or
            underlying health conditions that affect your ability to heal, you
            may not be eligible for certain treatments. Talk to a healthcare
            professional who can evaluate your case and create a tailored plan.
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
            alt="Patient consultation for Plantar Fasciitis"
          />
        </motion.div>
      </section>

      {/* =====================================================
          TREATMENT OPTIONS (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="pf-treatment">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">TREATMENT</span>

            <h2 className="capitalize-text">
              What Is the Treatment for Heel Pain?
            </h2>

            <p>
              Many individuals experiencing heel pain find relief through
              conservative, non-surgical treatments, which are often effective
              in promoting recovery. At Florida Foot Institute, Regenerative Foot and Ankle Medicine, we employ a variety of
              techniques to address heel pain, including:
            </p>
          </motion.div>

          <div className="options-grid">
            {conservativeTreatments.map((item, index) => (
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
          IF CONSERVATIVE TREATMENT FAILS (DIAGNOSIS SECTION)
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
            <span className="eyebrow">ADVANCED OPTIONS</span>

            <h2 className="capitalize-text">
              What Happens If Conservative Treatment Fails?
            </h2>

            <p>
              Florida Foot Institute, Regenerative Foot and Ankle Medicine offers the latest minimally invasive surgical
              treatments, and strives to provide the best plantar fasciitis
              treatments Florida has to offer.
            </p>
          </motion.div>

          <div className="diagnosis-grid">
            {advancedOptions.map((item) => (
              <div key={item.title}>
                <h3 className="capitalize-text">{item.title}</h3>
                <p style={{ marginBottom: "16px" }}>{item.text}</p>
                <a href={item.link} className="text-link">
                  Learn More
                  <ArrowRight size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="pf-recovery">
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
            alt="Recovery after Plantar Fasciitis treatment"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">RECOVERY &amp; RESULTS</span>

          <h2 className="capitalize-text">
            Recovery After Plantar Fasciitis Treatment
          </h2>

          <p>
            The time it takes to recover from Plantar Fasciitis depends on how
            it was treated and personal circumstances. With stretching exercises
            or special insoles, improvement can take several weeks to months;
            surgical interventions may take longer.
          </p>

          <p>
            Follow your doctor’s instructions—such as avoiding excessive weight
            on your foot, limiting aggravating activities, keeping the area
            clean, and attending regular follow-up visits. Supportive footwear,
            stretching, weight management, and avoiding high-impact activities
            help sustain long-term relief.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Typical timeline: a few weeks to several months</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Follow all weight-bearing and activity guidelines</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Maintain supportive shoes and daily stretching</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Attend regular follow-up visits to track progress</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          COST BANNER (RESULTS SECTION)
      ===================================================== */}

      <section className="results-section" id="pf-cost">
        <div
          className="results-bg"
          style={{
            backgroundImage: `url(${IMAGES.procedure})`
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
            <span className="eyebrow">COST &amp; TRANSPARENCY</span>

            <h2 className="capitalize-text">
              How Much Does Plantar Fasciitis Treatment Cost?
            </h2>

            <p>
              The cost of treating Plantar Fasciitis can vary based on several
              factors, including the type of treatment chosen, the severity of
              the condition, and where the treatment is carried out. Costs may
              depend on materials needed, surgical methods used, and any
              additional procedures required.
            </p>

            <p>
              Total costs can include fees for surgery, anesthesia, facility,
              post-operative care, and follow-up appointments, and may vary by
              location. Speak with your healthcare provider to fully understand
              the costs involved and explore payment options.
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
            Schedule a Plantar Fasciitis Consultation
          </h2>

          <p>
            Meet with Miguel Cunha, DPM, and the physicians at Florida Foot Institute, Regenerative Foot and Ankle Medicine
            in Midtown or Florida for a thorough evaluation and
            tailored heel pain treatment plan.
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

      <section className="faq-section" id="pf-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">PLANTAR FASCIITIS FAQ</span>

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

      {/* <section className="locations-section" id="pf-locations">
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
