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
    question: "How do I know if I need reconstructive foot surgery?",
    answer:
      "If you have extreme pain in your foot and/or ankle, deformity or disease in your foot that has caused loss of function, or suffered a trauma (such as a sports accident), then reconstructive foot surgery may provide the relief and best solution for regaining function in your feet."
  },
  {
    question: "Is reconstructive foot surgery painful?",
    answer:
      "Because you will be under anesthesia during the surgery, you will not feel any pain. However, the recovery process may produce discomfort and some level of pain, particularly as you work to regain function, usually through physical therapy. You can ask your doctor about the types of pain medication you can take to alleviate your symptoms."
  },
  {
    question: "How much does reconstructive foot surgery cost?",
    answer:
      "The cost will change depending on the specific issue you have with your foot and the type of surgery needed as a result. Your insurance should cover some or all of your medically necessary surgery. If you do not have insurance or have a large deductible and you need assistance, you can apply for financing or inquire about payment plans during your consultation."
  }
];

const sectionNavItems = [
  { id: "reconstructive-overview", label: "Overview" },
  { id: "reconstructive-about", label: "What It Is" },
  { id: "reconstructive-benefits", label: "Benefits" },
  { id: "reconstructive-candidates", label: "Ideal Candidates" },
  { id: "reconstructive-procedure", label: "The Procedure" },
  { id: "reconstructive-recovery", label: "Recovery" },
  { id: "reconstructive-results", label: "Results" },
  { id: "consultation", label: "Consultation" },
  { id: "reconstructive-faq", label: "FAQs" },
  { id: "reconstructive-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function ReconstructiveFootSurgeryPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("reconstructive-overview");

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
          aria-label="Reconstructive foot surgery page sections"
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

      <section className="service-hero" id="reconstructive-overview">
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

            <h1 className="capitalize-text">Reconstructive Foot Surgery</h1>

            <p>
              Correcting foot anatomy and addressing long-term structural issues
              to restore function, mobility, and independence.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS RECONSTRUCTIVE FOOT SURGERY?
      ===================================================== */}

      <section className="intro-section" id="reconstructive-about">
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
            <span className="eyebrow">RESTORING FUNCTION &amp; MOBILITY</span>

            <h2 className="capitalize-text">
              What is Reconstructive Foot Surgery?
            </h2>

            <p>
              Your foot is one of the most neglected parts of your body. If it’s
              not functioning correctly, it can affect your entire quality of
              life in terms of what you can and cannot easily do with your
              physical activities.
            </p>

            <p>
              Many people have lost function in their foot (or feet) due to
              trauma, infection, or even a birth defect resulting in
              degeneration of the foot. Reconstructive foot surgery is designed
              to correct foot anatomy and address long-term issues that affect
              daily life.
            </p>

            <p>
              By correcting issues with your foot, you can ease the stresses
              associated with your personal and social life and improve your
              overall self-esteem by being better able to take care of your
              needs without the frustration of having to wait on others.
            </p>

            <a href="#reconstructive-procedure" className="text-link">
              Learn About the Procedure
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="reconstructive-benefits">
        <div className="split-image">
          <motion.img
            src={IMAGES.walking}
            alt="Restoring mobility and independence"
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

          <h2 className="capitalize-text">
            Benefits of Reconstructive Foot Surgery
          </h2>

          <p>
            You may be suffering from foot issues and have attempted
            non-invasive treatment. You may also have had a previous minor
            surgery that was ineffective.
          </p>

          <p>
            Either way, you may be currently dealing with pain in your foot
            resulting in a loss of function that’s affecting your mobility. This
            may require you to depend on others for daily activities, causing
            stress and depression. Reconstructive foot surgery can help correct
            the issues in your foot (or feet), restoring function, mobility,
            independence, and state of mind. You can also stop further damage
            from occurring, which can create long-lasting effects that may not
            be able to be corrected.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Restore function and mobility
            </li>
            <li>
              <span />
              Regain independence in daily activities
            </li>
            <li>
              <span />
              Prevent further long-term damage
            </li>
            <li>
              <span />
              Improve overall quality of life and state of mind
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          IDEAL CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="reconstructive-candidates"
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
            Am I a Candidate for Reconstructive Foot Surgery?
          </h2>

          <p>
            You may have recurring symptoms, such as pain, numbness, or loss of
            function in your foot (or feet) due to a medical issue.
          </p>

          <p>
            If you have tried non-invasive treatment options and they have been
            unsuccessful, then you may need the type of reconstructive foot
            surgery New York City’s top podiatry destination Florida Foot Institute, Regenerative Foot and Ankle Medicine can
            provide. Contact us to schedule your consultation. During your
            consultation, we will examine your foot and review your medical
            history to verify your eligibility.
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
          THE PROCEDURE (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="reconstructive-procedure">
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

          <h2 className="capitalize-text">
            The Reconstructive Foot Surgery Procedure
          </h2>

          <p>
            This outpatient procedure usually requires general anesthesia for
            the duration of the surgery. While there are different techniques
            used in the various procedures, there is an average time of 2 hours
            for the surgery to be completed, though this can be shorter or
            longer depending on your specific foot needs.
          </p>

          <p>
            During the procedure, the surgeon will make incisions at the target
            location and rebuild the affected tendons, ligaments, and even bones
            involved with the medical issue. At times, the specific issue may
            only require minimally invasive procedures, in which the incisions
            are minimal, which aids in recovery time. Make sure to talk to your
            New York City reconstructive foot surgery provider beforehand to
            review the specific procedure that will be done to your foot and ask
            any questions you have then.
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
            alt="Reconstructive foot surgery procedure"
          />
        </motion.div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="reconstructive-recovery">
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
            alt="Recovery from reconstructive foot surgery"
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
            Recovery from Reconstructive Foot Surgery
          </h2>

          <p>
            You will not be able to drive or walk yourself home, so make sure
            you have assistance available once you recover from anesthesia. You
            will have a cast or possibly thick bandages on your foot, so you
            will need to keep it dry and elevated.
          </p>

          <p>
            Most importantly, you will need to rest and keep your leg elevated
            for at least two weeks after your surgery. Unless you work from
            home, you will need to stay home those two weeks, so plan to take
            off work. In addition, if your normal job involves standing on your
            feet for long periods, it may take up to 8 weeks before you can
            return to work. For intensive, complicated surgeries, it can take up
            to 3–6 months before you can return to work full time, so make sure
            to discuss this with your surgeon beforehand.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Arrange transportation and assistance post-anesthesia</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Rest and elevate leg for at least 2 weeks</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Up to 8 weeks off for jobs requiring prolonged standing</span>
            </div>
            <div>
              <strong>04</strong>
              <span>3–6 months for intensive, complicated reconstructions</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS BANNER
      ===================================================== */}

      <section className="results-section" id="reconstructive-results">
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
            <span className="eyebrow">EXPECTED OUTCOMES</span>

            <h2 className="capitalize-text">
              Results from Reconstructive Foot Surgery
            </h2>

            <p>
              Your recovery time will depend on the type of operation you have
              and how well you follow postoperative instructions. Swelling can
              last up to 3–4 months to fade, although, for more intricate
              surgeries, it may take up to a year for the swelling to subside.
            </p>

            <p>
              You will also have multiple follow-up visits to remove your cast
              or bandages and assess your healing. You won’t be able to wear
              regular footwear until after the cast has been removed and
              swelling has gone down enough for shoes to fit. You will slowly
              return to regular activities and will likely need physical therapy
              as your foot heals. It may be 2–6 months before you can bear your
              full weight unaided, but as you progress, you will walk on your
              own and begin to regain your independence.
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
            Your Consultation for Reconstructive Foot Surgery
          </h2>

          <p>
            Suffering from a foot condition can affect your entire life, from
            being limited in what you can do for yourself, to having to depend
            on others for assistance, to feeling mentally fatigued by your
            limitations. Reconstructive foot surgery offers you the opportunity
            to move past these conditions and enjoy more independence. Call or
            email today and set up your consultation.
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

      <section className="faq-section" id="reconstructive-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">RECONSTRUCTIVE FOOT SURGERY FAQ</span>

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

      {/* <section className="locations-section" id="reconstructive-locations">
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
