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
  hero:heroImage,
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
    "Confidence & Self-Esteem",
    "Helps address embarrassment or lower self-esteem by allowing your feet to look and feel more natural."
  ],
  [
    "02",
    "Permanent Separation",
    "Designed to separate fused toes for a lasting, permanent change to the appearance of the feet."
  ],
  [
    "03",
    "Restored Toe Function",
    "In rare cases where function is impaired, surgery can help restore full function so the toes can move independently."
  ]
];

const faqItems = [
  {
    question: "Will webbed toe separation surgery affect the ability to walk?",
    answer:
      "While there may be an extended recovery time due to the possible need for physical therapy due to stiffness from the cast or orthopedic boot, once the healing period has passed, then the toes should be able to move correctly, and walking will not be an issue."
  },
  {
    question: "Is webbed toe separation surgery painful?",
    answer:
      "There should be no pain during or directly after the surgery due to anesthesia. Afterward, there is likely to be some mild tenderness, which can be managed with pain medications. Once the cast or orthopedic boot is removed, there is likely to be some aching and stiffness, which will work itself out as the toes continue to heal."
  },
  {
    question: "How much does Webbed Toe Separation Surgery Cost?",
    answer:
      "The price varies depending on the extent of the surgery and how many toes require surgery. Your insurance provider should cover some or all of the cost. To find out more, make sure to contact Florida Foot Institute, Regenerative Foot and Ankle Medicine for a consultation to get a precise quote."
  }
];

const sectionNavItems = [
  { id: "webbed-overview", label: "Overview" },
  { id: "webbed-about", label: "What It Is" },
  { id: "webbed-benefits", label: "Benefits" },
  { id: "webbed-candidates", label: "Candidates" },
  { id: "webbed-procedure", label: "Procedure" },
  { id: "webbed-recovery", label: "Recovery" },
  { id: "webbed-results", label: "Results" },
  { id: "consultation", label: "Consultation" },
  { id: "webbed-faq", label: "FAQs" },
  { id: "webbed-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function WebbedToeSeparationSurgeryPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("webbed-overview");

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
          aria-label="Webbed toe separation surgery page sections"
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

      <section className="service-hero" id="webbed-overview">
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

            <h1 className="capitalize-text">Webbed Toe Separation Surgery</h1>

            <p>
              Permanent separation of fused toes at Florida Foot Institute, Regenerative Foot and Ankle Medicine to support
              confidence, natural appearance, and independent toe movement.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS WEBBED TOE SEPARATION SURGERY?
      ===================================================== */}

      <section className="intro-section" id="webbed-about">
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
            <span className="eyebrow">UNDERSTANDING THE CONDITION</span>

            <h2 className="capitalize-text">
              What is Webbed Toe Separation Surgery?
            </h2>

            <p>
              Webbed toe separation surgery is designed to separate the fused
              toes for a permanent change to the feet. Also known as twin toes,
              tiger toes, turkey toes, and duck toes, webbed toes refers to a
              condition in which a child is born with the toes fused together.
              It’s common for the second and third toes to be fused, but this
              condition can affect other toes.
            </p>

            <p>
              On occasion, there may be multiple toes fused together. While
              it’s common for just the soft tissue and skin to be fused, it is
              possible for the bones to also be connected. At Florida Foot Institute, Regenerative Foot and Ankle Medicine in
              New York City, Webbed Toe Separation Surgery is a common operation
              for this kind of condition.
            </p>

            <a href="#webbed-procedure" className="text-link">
              Learn About the Procedure
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS GRID
      ===================================================== */}

      <section className="benefits-section" id="webbed-benefits">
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
              Benefits of Webbed Toe Separation Surgery
            </h2>

            <p>
              It’s true that webbed toes do not necessarily affect someone’s
              ability to walk or other activities. However, while there may be
              no physical harm, someone’s mental state may be affected by how
              they are viewed by others, causing them to feel embarrassed or
              have lower self-esteem.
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
                  delay: index * 0.06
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
        id="webbed-candidates"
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
            Who is a Candidate for Webbed Toe Separation Surgery?
          </h2>

          <p>
            Anyone of any age can decide to have webbed toe surgery. However,
            it’s most common in children between the ages of 12 and 18 months,
            before the foot has time to fully develop.
          </p>

          <p>
            This can aid with recovery time as well, and an easier adjustment
            period to the difference in the toes. If you’re interested in you or
            your child having surgery for webbed toe separation, make sure to
            call and schedule an appointment for a consultation to make sure
            there are no problems with eligibility.
          </p>

          <a href="#consultation" className="text-link">
            Schedule a Consultation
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
          PROCEDURE (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="webbed-procedure">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">THE PROCEDURE</span>

            <h2 className="capitalize-text">
              Procedure for Webbed Toe Separation Surgery
            </h2>

            <p>
              The entire procedure takes anywhere from 2 to 5 hours to complete
              under general anesthesia so that you or your child is asleep
              through the surgery.
            </p>
          </motion.div>

          <div className="diagnosis-grid">
            <div>
              <h3 className="capitalize-text">01. Z-Plasty Marking &amp; Incision</h3>
              <p>
                The surgeon marks the toes, usually in a zigzag manner which
                mimics the incisions that will be made (known as Z-plasty), then
                cuts along these marks to split and remove the excess skin
                between the toes.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">02. Skin Grafting</h3>
              <p>
                Healthy skin is taken from another part of the body and grafted
                onto the toes to cover the missing skin, increasing the chances
                that the body will accept the graft.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">03. Bandaging &amp; Casting</h3>
              <p>
                After the process is complete, the surgeon bandages the feet and
                places them in a cast so the wounds can heal correctly and avoid
                getting other wounds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="webbed-recovery">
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
            alt="Recovery from webbed toe separation surgery"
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
            Recovery from Webbed Toe Separation Surgery
          </h2>

          <p>
            After surgery, the foot will remain in the cast or orthopedic shoe
            for around 3 weeks. This keeps the foot from moving, which aids in
            healing. It’s also important to keep the cast dry, so it should be
            covered during a shower or bath.
          </p>

          <p>
            After the cast is removed, a splint is placed on the foot to
            continue protecting the toes as they finish recovering. Depending on
            the severity of the original condition—and after weeks of
            immobilization—physical therapy may be needed to restore full toe
            function and work out stiff joints.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Cast or orthopedic shoe for around 3 weeks</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Keep the cast dry during showers or baths</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Protective splint applied after cast removal</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Physical therapy as needed for function and stiffness</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS BANNER
      ===================================================== */}

      <section className="results-section" id="webbed-results">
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
              Results from Webbed Toe Separation Surgery
            </h2>

            <p>
              After surgery, the foot will now appear different, particularly
              as the toes begin to move independently and develop their fine
              motor muscles. The toes themselves should function normally. If
              this operation is done on your child, then the toes should be able
              to grow normally after healing.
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
            Schedule a Consultation Today
          </h2>

          <p>
            If you’re interested in webbed toe separation surgery for yourself
            or your child, contact Florida Foot Institute, Regenerative Foot and Ankle Medicine in Midtown or Downtown
            Florida to verify eligibility and discuss your options.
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

      <section className="faq-section" id="webbed-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">WEBBED TOE SEPARATION SURGERY FAQ</span>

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

      {/* <section className="locations-section" id="webbed-locations">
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
