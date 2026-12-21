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

const treatedConditions = [
  "Achilles Tendonitis",
  "Acute & Chronic Muscle Pain",
  "Bursitis",
  "Chronic Heel Pain",
  "Heel Spurs",
  "Ligament Pain",
  "Plantar Fasciitis",
  "Morton's Neuroma",
  "Posterior Tibial Tendonitis (Shin Splints)"
];

const benefitItems = [
  ["01", "Non-Invasive", "No incisions or surgical disruption to the body."],
  [
    "02",
    "No Anesthesia Required",
    "Performed comfortably in the office without general or local anesthesia."
  ],
  ["03", "No Scarring", "Leaves no scars or marks after treatment."],
  [
    "04",
    "No Downtime",
    "Walk out of the office and return to normal daily activities immediately."
  ],
  [
    "05",
    "Over 80% Patient Satisfaction",
    "Over 80% effective in relieving pain and restoring mobility."
  ],
  [
    "06",
    "Cost Effective",
    "A practical non-surgical alternative often eligible for FSA or HSA funds."
  ],
  [
    "07",
    "Faster Healing",
    "Stimulates blood circulation and new blood vessels to accelerate tissue repair."
  ]
];

const comparisonOptions = [
  {
    title: "EPAT vs. Cortisone Injections",
    text: "The Goal: Cortisone suppresses inflammation to stop pain. EPAT creates controlled inflammation to restart healing. The Long Game: Cortisone is excellent for quick relief, but it can weaken tissue over time if overused. EPAT strengthens tissue by regenerating collagen, offering a more long-term structural fix."
  },
  {
    title: "EPAT vs. Surgery",
    text: "The Risk: Surgery involves anesthesia, incisions, and potential scar tissue. EPAT is non-invasive with zero risk of infection. The Downtime: Surgery often requires weeks in a boot or crutches. With EPAT, you walk out the door the same day."
  }
];

const patientExperienceSteps = [
  {
    title: "01. The Session",
    text: "A typical session lasts only about 10 to 15 minutes. You will sit or lie comfortably while your doctor applies a coupling gel to the injured area—much like an ultrasound. We then use a handheld applicator to deliver pressure waves in a circular motion over the pain point."
  },
  {
    title: "02. The Sensation",
    text: "Patients often ask, 'Does it hurt?' It is not painful in the traditional sense, but it can be intense. You will feel a rapid tapping sensation that may feel uncomfortable or tender, similar to a deep tissue massage on a sore muscle. We can adjust the intensity level to match your tolerance, and the treatment is over very quickly."
  },
  {
    title: "03. The Aftermath",
    text: "You can walk out of our office immediately. In fact, many patients experience immediate pain relief due to the analgesic (pain-numbing) effect of the waves."
  }
];

const faqItems = [
  {
    question: "How many treatments will I need?",
    answer:
      "While every injury is unique, most patients require a series of 3 to 5 sessions, spaced one week apart. Consistency is key to letting the biological changes take hold."
  },
  {
    question: "Is there any downtime?",
    answer:
      "Zero. This is one of the biggest advantages of EPAT compared to surgery. You can return to work and normal daily activities immediately. We usually recommend avoiding high-impact running or jumping for 24 hours after a session, but walking is perfectly fine."
  },
  {
    question: "How fast will I see results?",
    answer:
      "Some patients feel better after just one treatment. For others, the relief builds cumulatively over the few weeks of the course. Since the treatment works by stimulating tissue regeneration, the healing continues even after your sessions are finished. Maximum recovery is typically seen 8 to 12 weeks after the final treatment."
  },
  {
    question: "Is it covered by insurance?",
    answer:
      "EPAT is FDA-cleared, but most insurance companies currently classify it as an elective procedure. However, the cost is often eligible for Flexible Spending Accounts (FSA) or Health Savings Accounts (HSA). During your consultation, our team will provide a clear breakdown of the costs so there are no surprises."
  }
];

const sectionNavItems = [
  { id: "epat-overview", label: "Overview" },
  { id: "epat-about", label: "What Is EPAT?" },
  { id: "epat-conditions", label: "Treated Conditions" },
  { id: "epat-benefits", label: "Benefits" },
  { id: "epat-science", label: "The Science" },
  { id: "epat-candidates", label: "Is It Right for You?" },
  { id: "epat-comparison", label: "EPAT vs. Traditional" },
  { id: "epat-experience", label: "Patient Experience" },
  { id: "epat-tips", label: "Insider Tips" },
  { id: "epat-faq", label: "FAQs" },
  { id: "epat-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function ShockwaveTherapyPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("epat-overview");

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
          aria-label="Shockwave therapy page sections"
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

      <section className="service-hero" id="epat-overview">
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
              IN MIDTOWN AND DOWNTOWN FLORIDA
            </span>

            <h1 className="capitalize-text">Shockwave Therapy</h1>

            <p>
              FDA-cleared, non-invasive Extracorporeal Pulse Activation
              Technology (EPAT) at Florida Foot Institute, Regenerative Foot and Ankle Medicine to break down scar tissue,
              stimulate healing, and eliminate chronic pain with zero downtime.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS SHOCKWAVE THERAPY?
      ===================================================== */}

      <section className="intro-section" id="epat-about">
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
              EXTRACORPOREAL PULSE ACTIVATION TECHNOLOGY (EPAT)
            </span>

            <h2 className="capitalize-text">What is Shockwave Therapy?</h2>

            <p>
              Also known as Extracorporeal Pulse Activation Technology, EPAT is
              a non-invasive way to treat plantar fasciitis using pulsed
              pressure waves to break down scar tissue and swelling, reduce
              pain, and increase the circulation of blood and growth factors to
              stimulate the growth of new plantar fascia. Here at Gotham
              Footcare in Florida, Shockwave Therapy involves 4 to 6 in-office
              sessions of approximately 10 minutes each, once a week.
            </p>

            <p>
              There is no downtime needed, no incisions, no anesthesia, and it
              is over 80% effective. Cleared by the FDA, this advanced therapy
              delivers high-energy sound waves into painful areas to enhance
              blood circulation and improve the regenerative potential of
              damaged tissue. Typically, patients begin to experience beneficial
              effects after only 1 or 2 treatments, quickly restoring mobility
              and quality of life.
            </p>

            <a href="#epat-conditions" className="text-link">
              View Treated Conditions
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          COMMONLY TREATED CONDITIONS (SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="epat-conditions">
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
            Commonly Treated Conditions with EPAT
          </h2>

          <p>
            Shockwave Therapy effectively targets a wide range of chronic foot,
            ankle, and soft-tissue conditions.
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
                delay: (index % 3) * 0.06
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
          BENEFITS OF EPAT (BENEFITS GRID)
      ===================================================== */}

      <section className="benefits-section" id="epat-benefits">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">BENEFITS</span>

            <h2 className="capitalize-text">Benefits of EPAT</h2>
          </motion.div>

          <div className="benefits-grid">
            {benefitItems.map(([number, title, text], index) => (
              <motion.div
                className={`benefit-card ${
                  index === benefitItems.length - 1 ? "benefit-card-wide" : ""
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
          THE SCIENCE (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="epat-science">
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
          <span className="eyebrow">THE SCIENCE</span>

          <h2 className="capitalize-text">How Sound Waves Heal</h2>

          <p>
            To understand why EPAT works, it helps to understand chronic injury.
            When you have a condition like long-term Plantar Fasciitis or
            Achilles Tendonitis, the tissue has often entered a state of
            degeneration. Essentially, the body has "given up" on acute
            inflammation and stopped sending the necessary blood flow to repair
            the damage.
          </p>

          <p>
            Shockwave therapy uses pressure waves—acoustic energy—to target that
            dormant tissue. These waves penetrate deep into the affected area to
            stimulate metabolism and enhance blood circulation, creating a
            response called <strong>neovascularization</strong> (the formation
            of new blood vessels). Think of it as a loud wake-up call to your
            immune system that triggers a fresh healing cycle to regenerate
            damaged tissue and break down scar tissue.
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
            alt="Shockwave therapy acoustic wave healing"
          />
        </motion.div>
      </section>

      {/* =====================================================
          IS THIS RIGHT FOR YOU? (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="epat-candidates"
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

          <h2 className="capitalize-text">Is This Right for You?</h2>

          <p>
            Most patients we see for Shockwave Therapy in our Florida offices
            fall into a specific category: they have tried everything else. This
            treatment is ideal for patients who have dealt with pain for months
            (or years) and haven't seen long-term results from traditional
            methods like icing, taping, orthotics, or cortisone injections.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Plantar Fasciitis: Chronic heel pain that spikes in the morning.
            </li>
            <li>
              <span />
              Achilles Tendonitis: Stiffness and pain at the back of the heel or
              ankle.
            </li>
            <li>
              <span />
              Heel Spurs: Calcium deposits causing discomfort.
            </li>
            <li>
              <span />
              Morton’s Neuroma: Nerve pain in the ball of the foot.
            </li>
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
            src={IMAGES.doctor}
            alt="Podiatrist consulting on Shockwave Therapy"
          />
        </motion.div>
      </section>

      {/* =====================================================
          EPAT VS. TRADITIONAL TREATMENTS (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="epat-comparison">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">WEIGHING YOUR OPTIONS</span>

            <h2 className="capitalize-text">
              EPAT vs. Traditional Treatments
            </h2>

            <p>
              Many patients ask us how Shockwave Therapy compares to other
              options they’ve been offered, specifically cortisone injections or
              surgery. Here is how they stack up:
            </p>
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
          THE PATIENT EXPERIENCE (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="epat-experience">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">THE PATIENT EXPERIENCE</span>

            <h2 className="capitalize-text">Simple, Fast, and Non-Invasive</h2>

            <p>
              New technology can be intimidating, especially when it involves
              "shockwaves." However, the reality of the appointment is quite
              simple and fast. There are no incisions, no anesthesia, and no
              long recovery periods.
            </p>
          </motion.div>

          <div className="diagnosis-grid">
            {patientExperienceSteps.map((step) => (
              <div key={step.title}>
                <h3 className="capitalize-text">{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          INSIDER TIPS (RECOVERY SECTION)
      ===================================================== */}

      <section className="recovery-section" id="epat-tips">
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
            alt="Recovery tips after Shockwave Therapy"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">INSIDER TIPS</span>

          <h2 className="capitalize-text">
            Getting the Best Results from Your Sessions
          </h2>

          <p>
            Because EPAT works differently from most treatments, the recovery
            rules are a little different, too:
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>
                <strong>Skip the Ibuprofen:</strong> Avoid anti-inflammatory
                meds (like Advil, Motrin, or Aleve) for 4 weeks during
                treatment, as they can cancel out the productive inflammatory
                response. Tylenol is fine for pain relief.
              </span>
            </div>
            <div>
              <strong>02</strong>
              <span>
                <strong>Keep Moving (Within Reason):</strong> Tendons heal
                better with gentle load. Gentle walking helps organize new
                collagen fibers as they form.
              </span>
            </div>
            <div>
              <strong>03</strong>
              <span>
                <strong>Hydrate:</strong> Better hydration supports better
                circulation, which is exactly what we are trying to stimulate.
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      

      {/* =====================================================
          FAQ
      ===================================================== */}

      <section className="faq-section" id="epat-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">SHOCKWAVE THERAPY FAQ</span>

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

      {/* <section className="locations-section" id="epat-locations">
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
