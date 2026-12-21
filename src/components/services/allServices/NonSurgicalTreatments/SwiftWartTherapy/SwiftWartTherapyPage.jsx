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

const faqItems = [
  {
    question: "How do I know if I need Swift wart therapy?",
    answer:
      "If you’re unhappy or uncomfortable with warts on your feet, you may want to consider Swift wart therapy. This therapy is particularly effective at treating warts that have come back and/or multiplied. In addition, if your warts are inflamed, bleeding, or painful, they may be malignant growths and need removal."
  },
  {
    question: "Is Swift wart therapy painful?",
    answer:
      "Some people may experience mild discomfort for 2-3 seconds during the procedure when the skin is heated, but this will depend on one’s skin sensitivity. Any other discomfort will subside as soon as the Swift device is removed, and no numbing is needed for this procedure. With each successive treatment, there will be less discomfort as warts begin to heal."
  },
  {
    question: "How much does Swift wart therapy cost?",
    answer:
      "Swift Wart Therapy is considered an advanced, elective treatment for plantar warts and is not reimbursable through insurance plans. Payment is due at the time of service. The price depends on the number and severity of your warts. Financing or payment options are available if needed. If you have any questions about cost or eligibility, our staff will be happy to assist you."
  }
];

const sectionNavItems = [
  { id: "swift-overview", label: "Overview" },
  { id: "swift-about", label: "What Is Swift?" },
  { id: "swift-benefits", label: "Benefits" },
  { id: "swift-candidates", label: "Candidates" },
  { id: "swift-procedure", label: "The Procedure" },
  { id: "swift-recovery", label: "Recovery" },
  { id: "swift-results", label: "Results" },
  { id: "swift-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "swift-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function SwiftWartTherapyPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("swift-overview");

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
          aria-label="Swift wart therapy page sections"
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

      <section className="service-hero" id="swift-overview">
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

            <h1 className="capitalize-text">Swift Wart Therapy</h1>

            <p>
              An FDA-approved microwave energy treatment at Florida Foot Institute, Regenerative Foot and Ankle Medicine that
              stimulates your body’s immune response to target plantar warts at
              the root cause—with no anesthesia, bandages, or downtime.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS SWIFT WART THERAPY?
      ===================================================== */}

      <section className="intro-section" id="swift-about">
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
            <span className="eyebrow">UNDERSTANDING SWIFT THERAPY</span>

            <h2 className="capitalize-text">What is Swift Wart Therapy?</h2>

            <p>
              Many people find they develop warts on their bodies—unsightly,
              fleshy protrusions that can cause embarrassment, discomfort, or
              both. Even worse, they can become irritated, inflamed open wounds
              that do not heal, which may be a sign they’re malignant. Plantar
              warts are specifically located on your feet and are more painful
              than other warts due to the pressure on your feet.
            </p>

            <p>
              Swift wart therapy is based on a new, FDA-approved device that
              uses microwave energy through its specialized probe to remove
              plantar warts. All warts are caused by the human papillomavirus
              (HPV), so this treatment works directly against HPV by stimulating
              the body’s immune response.
            </p>

            <a href="#swift-procedure" className="text-link">
              Learn About the Procedure
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="swift-benefits">
        <div className="split-image">
          <motion.img
            src={IMAGES.walking}
            alt="Swift wart therapy relieving plantar wart discomfort"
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
          <span className="eyebrow">BENEFITS</span>

          <h2 className="capitalize-text">Benefits of Swift Wart Therapy</h2>

          <p>
            Swift wart therapy can improve several issues for you—whether you
            feel like you’re walking on pebbles, have pain under pressure, a
            bleeding and painful lesion, a yellow crust, or faded sensation that
            keeps you from physical activities.
          </p>

          <p>
            When other treatments fail and warts come back or multiply, Swift
            wart therapy alleviates symptoms by treating the cause—the HPV
            virus—so they stop once and for all. Your risk of malignant tumors
            lessens, and pain, discomfort, and numbness are corrected for an
            improved standard of living.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Targets the underlying HPV virus directly
            </li>
            <li>
              <span />
              Relieves pressure, pain, bleeding, and discomfort
            </li>
            <li>
              <span />
              Effective for recurring or multiplying warts
            </li>
            <li>
              <span />
              Improves comfort and mobility in daily activities
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="swift-candidates"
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
          <span className="eyebrow">WART REMOVAL CANDIDATES</span>

          <h2 className="capitalize-text">
            Am I a Candidate for Swift Wart Therapy?
          </h2>

          <p>
            If you have warts on your feet, they may not be bothering you. But
            if you have tried various treatments to remove them and have not
            experienced success, then Swift wart therapy may be the next step
            for you.
          </p>

          <p>
            If you want to get rid of your warts or recurring warts, call Gotham
            Footcare in New York City to schedule a consultation. Our doctors
            will verify your eligibility and get started on your plan.
          </p>

          <a href="#consultation" className="text-link">
            Verify Your Eligibility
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
            alt="Podiatrist evaluating plantar warts for Swift therapy"
          />
        </motion.div>
      </section>

      {/* =====================================================
          THE PROCEDURE (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="swift-procedure">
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
          <span className="eyebrow">THE PROCEDURE</span>

          <h2 className="capitalize-text">The Swift Wart Therapy Procedure</h2>

          <p>
            This outpatient procedure takes place right in the doctor’s office
            at Florida Foot Institute, Regenerative Foot and Ankle Medicine. There is no anesthesia necessary (not even a
            topical numbing agent), which minimizes your time in the office.
          </p>

          <p>
            Your treatment lasts no more than 5–10 minutes and involves no
            bandages or breaks in the skin. During the visit, your doctor places
            the Swift probe on the affected area. Once done, you can pull your
            socks back on and commute home without pain or complications.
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
            alt="Swift microwave wart therapy outpatient procedure"
          />
        </motion.div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="swift-recovery">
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
            alt="Immediate recovery after Swift wart therapy"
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

          <h2 className="capitalize-text">Recovery from Swift Wart Therapy</h2>

          <p>
            Recovery time is extremely, well, “swift” from this treatment. You
            can immediately go back to your daily activities, and there is no
            need for any specific care once at home or between treatments.
          </p>

          <p>
            You may feel minimal to no soreness depending on where your warts
            are or how many are treated, and this sensation should lessen after
            each session. If needed, you can take over-the-counter pain
            relievers—particularly if you have multiple warts.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Return to daily activities immediately</span>
            </div>
            <div>
              <strong>02</strong>
              <span>No bandages or special at-home wound care needed</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Minimal to no soreness after each session</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS BANNER
      ===================================================== */}

      <section className="results-section" id="swift-results">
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
            <span className="eyebrow">EXPECTED RESULTS</span>

            <h2 className="capitalize-text">Results from Swift Wart Therapy</h2>

            <p>
              Your warts will not immediately look any different. Instead, they
              will gradually shrink starting at the edges and moving inward, and
              should completely disappear after a few months once your immune
              system targets the treatment area.
            </p>

            <p>
              Keep in mind that this is a multi-treatment therapy. You will need
              to come in 3–4 times depending on the amount and severity of your
              warts, with 2–4 weeks of rest in between each treatment—working
              with your body’s natural immune cycle to treat HPV at the root
              cause.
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
            Schedule a Swift Wart Therapy Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices to verify your
            eligibility and start a targeted, no-downtime treatment plan for
            plantar warts.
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

      <section className="faq-section" id="swift-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">SWIFT WART THERAPY FAQ</span>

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

      {/* <section className="locations-section" id="swift-locations">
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
