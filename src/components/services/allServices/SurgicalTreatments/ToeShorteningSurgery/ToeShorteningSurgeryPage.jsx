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

const benefitItems = [
  [
    "01",
    "Pain Reduction",
    "Reduce discomfort caused by a longer toe pressing against the front of closed-toe shoes, especially lifted heels."
  ],
  [
    "02",
    "Prevent Further Deformity",
    "Helps keep a longer toe from bending over time into a worsening hammertoe deformity."
  ],
  [
    "03",
    "Fewer Skin & Nail Issues",
    "Alleviates chronic irritation that can lead to blisters, scarring, open wounds, corns, sores, or fungal nail infections."
  ],
  [
    "04",
    "Increased Activity",
    "With less pain and greater comfort in footwear, everyday walking and physical activities become easier."
  ],
  [
    "05",
    "Greater Self-Confidence",
    "Feel more at ease wearing open-toed shoes or going barefoot at the beach without worrying about toe appearance."
  ],
  [
    "06",
    "Quality of Life",
    "Addresses both medical discomfort and aesthetic concerns for lasting peace of mind."
  ]
];

const procedureMethods = [
  {
    title: "Joint Resection (Arthroplasty)",
    text: "Involves the removal of a piece of one of the small toe joints to shorten the toe and allow comfortable alignment."
  },
  {
    title: "Bone Mending (Fusion)",
    text: "An entire bone joint is removed so the two bone ends can heal together into a shorter, stable position. A wire or implant is typically used to hold the bones steady as they heal, and the wire is removed after healing is complete."
  }
];

const faqItems = [
  {
    question: "How do I know if I need toe shortening surgery?",
    answer:
      "If you have a toe that is longer than the other toes and sticking out, it may be causing pain on the tip of the toe, thick calluses, and open wounds. It may also interfere with wearing shoes comfortably, walking, or other activities. If you would like to keep your toe from deforming further or simply improve its appearance, then you might want to consider toe shortening surgery."
  },
  {
    question: "How much does toe shortening surgery cost?",
    answer:
      "The cost for this procedure varies depending on the specific type of technique used, which depends on how severe your longest toe is. Some or all of the costs should be covered by your insurance if this surgery is needed for medical reasons. Make sure to ask about financing or payment options during your consultation."
  },
  {
    question: "Is toe shortening surgery painful?",
    answer:
      "During surgery, there will be anesthesia to numb the area, so any pain you feel will come afterward. It will likely feel sore and tender, but this is normal and minimal. You can manage the pain with prescription medications given by the doctor."
  }
];

const sectionNavItems = [
  { id: "toe-overview", label: "Overview" },
  { id: "toe-about", label: "What It Is" },
  { id: "toe-benefits", label: "Benefits" },
  { id: "toe-candidates", label: "Candidates" },
  { id: "toe-procedure", label: "The Procedure" },
  { id: "toe-recovery", label: "Recovery" },
  { id: "toe-results", label: "Results" },
  { id: "consultation", label: "Consultation" },
  { id: "toe-faq", label: "FAQs" },
  { id: "toe-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function ToeShorteningSurgeryPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("toe-overview");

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
          aria-label="Toe shortening surgery page sections"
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

      <section className="service-hero" id="toe-overview">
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

            <h1 className="capitalize-text">Toe Shortening Surgery</h1>

            <p>
              A minimally invasive outpatient procedure at Florida Foot Institute, Regenerative Foot and Ankle Medicine to
              reduce pain, improve footwear comfort, and restore balanced toe
              proportions.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS TOE SHORTENING SURGERY?
      ===================================================== */}

      <section className="intro-section" id="toe-about">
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
            <span className="eyebrow">UNDERSTANDING THE PROCEDURE</span>

            <h2 className="capitalize-text">What is Toe Shortening Surgery?</h2>

            <p>
              Feet play an essential role in a healthy life. However, many
              people are born with a toe longer than their big toe—usually the
              second, though this condition can also affect other toes. As a
              result, there may be pain or discomfort associated with wearing
              shoes, particularly if the heel is lifted, resulting in more
              pressure on the front of the foot.
            </p>

            <p>
              Fortunately, for patients at Florida Foot Institute, Regenerative Foot and Ankle Medicine in New York City toe
              shortening surgery is available. This is a minimally invasive
              procedure during which the longest toe is shortened so that it
              doesn’t stick out and shoes can be comfortably worn again.
            </p>

            <a href="#toe-procedure" className="text-link">
              Learn About the Procedure
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS GRID
      ===================================================== */}

      <section className="benefits-section" id="toe-benefits">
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
              Benefits of Toe Shortening Surgery
            </h2>

            <p>
              The biggest two benefits of toe shortening surgery are a reduction
              in pain and an increase in self-confidence—helping improve both
              comfort and overall quality of life.
            </p>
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
          CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="toe-candidates"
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
            Am I a Candidate for Toe Shortening Surgery?
          </h2>

          <p>
            If you have a toe that is longer than your other toes, it may be
            affecting your self-esteem and/or causing pain and discomfort.
          </p>

          <p>
            If you are interested in toe shortening surgery, New York City
            patients will need to call or email to set up an appointment with
            Florida Foot Institute, Regenerative Foot and Ankle Medicine. Our expert doctors will examine your toes and
            review your medical history. As long as you are in reasonably good
            health, you should be a good candidate for this procedure.
          </p>

          <a href="#consultation" className="text-link">
            Schedule Your Evaluation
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
            alt="Consultation with Florida Foot Institute, Regenerative Foot and Ankle Medicine specialist"
          />
        </motion.div>
      </section>

      {/* =====================================================
          THE PROCEDURE (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="toe-procedure">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">THE PROCEDURE</span>

            <h2 className="capitalize-text">
              The Toe Shortening Surgery Procedure
            </h2>

            <p>
              This surgery is an outpatient procedure that takes up to three
              hours due to the effects of anesthesia or sedation. During your
              procedure, the surgeon will likely use one of two methods to
              remove a piece of the bone in your toe to shorten it.
            </p>
          </motion.div>

          <div className="options-grid">
            {procedureMethods.map((item, index) => (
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
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="toe-recovery">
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
            alt="Recovery from toe shortening surgery"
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
            Recovery from Toe Shortening Surgery
          </h2>

          <p>
            Recovery times can vary depending on how extensive the surgery was,
            which varies for each patient depending on the length of the toe and
            how much it is shortened.
          </p>

          <p>
            While it’s possible to be able to wear regular shoes and return to
            normal activities in two weeks, it can take up to 3 months for more
            severe cases. Generally speaking, however, toe shortening surgery
            takes an average of 6 weeks to fully heal.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Regular shoes possible as early as 2 weeks in mild cases</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Average full healing time is around 6 weeks</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Up to 3 months for more severe corrections</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS BANNER
      ===================================================== */}

      <section className="results-section" id="toe-results">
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
            <span className="eyebrow">EXPECTED OUTCOMES</span>

            <h2 className="capitalize-text">
              Results from Toe Shortening Surgery
            </h2>

            <p>
              Once the toes have completely healed, the foot will look
              noticeably different, with the toes now more evenly matched.
            </p>

            <p>
              Scarring is also minimal, often disappearing into the folds of the
              toe. More importantly, there should be no more chronic pain from
              the toe sticking out. Shoes should fit better, and some activities
              may now be easier to accomplish.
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
            Consultation for Toe Shortening Surgery
          </h2>

          <p>
            If you are interested in reducing pain and embarrassment from a
            longer toe, then Florida Foot Institute, Regenerative Foot and Ankle Medicine is ready to take care of your
            orthopedic needs in New York City. To find out more, call or email
            for a private consultation and get started on your new look today.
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

      <section className="faq-section" id="toe-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">TOE SHORTENING SURGERY FAQ</span>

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

      {/* <section className="locations-section" id="toe-locations">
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
