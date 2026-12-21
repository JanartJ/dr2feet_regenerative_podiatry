import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Plus,
  MapPin
} from "lucide-react";

import "./FlatFootSurgeryPage.css";

/*
|--------------------------------------------------------------------------
| IMAGE PLACEHOLDERS
|--------------------------------------------------------------------------
| Replace these with your actual image imports later.
*/

import heroImage from "../../../../../assets/footcare1.jpg";

const IMAGES = {
  hero: heroImage,
  doctor:
    "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=1000&q=85",
  patient:
    "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=85",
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

const fadeIn = {
  hidden: {
    opacity: 0
  },
  visible: {
    opacity: 1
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
    "Improved Mobility",
    "Improve your ability to stand, walk, and participate in daily and recreational activities."
  ],
  [
    "02",
    "Chronic Pain Relief",
    "Ease chronic pain associated with flat feet, especially if you need to stand for long periods every day."
  ],
  [
    "03",
    "Reduced Swelling & Joint Pain",
    "Reduce pain and/or swelling inside the ankle, calf, knees, lower legs, lower back, and hips."
  ],
  [
    "04",
    "Less Foot Stiffness",
    "Help ease stiffness in the feet caused by collapsed or low arches."
  ],
  [
    "05",
    "Balanced Weight Distribution",
    "Correct uneven weight distribution across your feet and legs so shoes wear more evenly."
  ],
  [
    "06",
    "Long-Term Arch Support",
    "Reconstruct ligaments and tendons to restore the arch and provide lasting structural support."
  ]
];

const faqItems = [
  {
    question: "How do I know if I need flat foot surgery?",
    answer:
      "Many people have flat feet, but no symptoms from it. However, if you have swelling in your ankles and pain in your feet and legs when you're standing, walking, or running, you may want to consider flat foot surgery. In addition, you may have numbness or tingling sensations in your foot on the inside of the ankle, indicating there may be damage to the nerves there."
  },
  {
    question: "Is flat foot surgery painful?",
    answer:
      "During the actual surgery, you will be sedated. Afterward, the doctor will give you a shot to manage pain directly after. Once that has worn off, you will take prescription painkillers to manage the pain as the foot begins to heal. You will need to elevate your leg as much as possible for the first 2 weeks following your surgery."
  },
  {
    question: "How much does flat foot surgery cost?",
    answer:
      "Flat foot surgery may be medically necessary, and if so, your insurance provider will cover part or all of the cost. If you do not have health insurance, you can ask about financing or payment options during your consultation if needed."
  }
];

const sectionNavItems = [
  { id: "flatfoot-overview", label: "Overview" },
  { id: "flatfoot-about", label: "What It Is" },
  { id: "flatfoot-benefits", label: "Benefits" },
  { id: "flatfoot-candidates", label: "Ideal Candidate" },
  { id: "flatfoot-procedure", label: "The Procedure" },
  { id: "flatfoot-recovery", label: "Recovery" },
  { id: "flatfoot-results", label: "Results" },
  { id: "consultation", label: "Consultation" },
  { id: "flatfoot-faq", label: "FAQs" },
  { id: "flatfoot-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function FlatFootSurgeryPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("flatfoot-overview");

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

    const nav = document.querySelector(".flatfoot-section-nav");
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
    <main className="flatfoot-page">
      {/* SECTION NAVIGATION */}
      <div className="flatfoot-section-nav">
        <nav
          className="flatfoot-section-nav-inner"
          aria-label="Flat foot surgery page sections"
          ref={sectionNavRef}
        >
          {sectionNavItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-section-id={item.id}
              className={`flatfoot-section-nav-link ${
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

      <section className="flatfoot-hero" id="flatfoot-overview">
        <div
          className="flatfoot-hero-bg"
          style={{
            backgroundImage: `url(${IMAGES.hero})`
          }}
        />

        <div className="flatfoot-hero-overlay" />

        <div className="flatfoot-container">
          <motion.div
            className="flatfoot-hero-content"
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

            <h1 className="capitalize-text">Flat Foot Surgery</h1>

            <p>
              Reconstructive foot surgery at Florida Foot Institute, Regenerative Foot and Ankle Medicine to restore your
              arch, improve weight distribution, and relieve chronic pain in
              your feet and legs.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS FLAT FOOT SURGERY?
      ===================================================== */}

      <section className="intro-section" id="flatfoot-about">
        <div className="flatfoot-container">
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

            <h2 className="capitalize-text">What is Flat Foot Surgery?</h2>

            <p>
              You may have a condition in which your feet have a low arch or no
              arch at all, with one if not both of your feet completely flat to
              the ground.
            </p>

            <p>
              Without an arch or a higher arch, there is a lack of spring in
              your steps, with the result that your body weight may not be
              distributed evenly across your feet and legs. Because your arch
              determines the way you walk, your feet may roll to the inner side
              or cause the feet to point outward.
            </p>

            <p>
              The arches can also collapse, or there may be chronic pain in your
              feet and legs. Flat foot surgery aims to correct this issue. At
              Florida Foot Institute, Regenerative Foot and Ankle Medicine in Florida flat foot surgery reconstructs the
              foot’s ligaments and tendons to restore the arch and provide
              support. Any bone deformities can also be addressed during this
              surgery.
            </p>

            <a href="#flatfoot-procedure" className="text-link">
              Learn About the Procedure
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS GRID
      ===================================================== */}

      <section className="benefits-section" id="flatfoot-benefits">
        <div className="flatfoot-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">BENEFITS</span>

            <h2 className="capitalize-text">Benefits of Flat Foot Surgery</h2>

            <p>
              Improving the ability to stand, walk, and participate in other
              activities are some of the main benefits of flat foot surgery.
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
          IDEAL CANDIDATE (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="flatfoot-candidates"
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
          <span className="eyebrow">IDEAL CANDIDATE</span>

          <h2 className="capitalize-text">
            Am I a Candidate for Flat Foot Surgery?
          </h2>

          <p>
            If you have a low arch or no arch, you may be living pain-free
            without any difficulty with your daily activities.
          </p>

          <p>
            However, if you do experience chronic pain or trouble standing or
            walking, you may want to consider flat foot surgery. To find out if
            this is the best option for you, you will need to come to Gotham
            Footcare for a consultation to establish eligibility. Call or email
            to set up your appointment.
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
            src={IMAGES.consultation}
            alt="Consultation with Florida Foot Institute, Regenerative Foot and Ankle Medicine specialist"
          />
        </motion.div>
      </section>

      {/* =====================================================
          THE PROCEDURE (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="flatfoot-procedure">
        <div className="split-image">
          <motion.img
            src={IMAGES.procedure}
            alt="Flat foot surgical reconstruction"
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
          <span className="eyebrow">THE PROCEDURE</span>

          <h2 className="capitalize-text">The Flat Foot Surgery Procedure</h2>

          <p>
            This outpatient procedure will take about 2 hours, though it can go
            longer. You will be placed under general anesthesia or sedation. The
            operation itself is a combination of several procedures to repair
            the tendons and ligaments that support your arch, as well as reshape
            the bone.
          </p>

          <p>
            Depending on the severity of the condition, you may also need
            further procedures to repair tendons and/or cartilage connecting to
            your ankles, such as the Achilles heel. Before flat foot surgery
            Florida patients will be walked through the specific steps that
            need to be done for your particular foot condition by your doctor.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Outpatient procedure lasting about 2 hours
            </li>
            <li>
              <span />
              Performed under general anesthesia or sedation
            </li>
            <li>
              <span />
              Repairs arch-supporting tendons and ligaments
            </li>
            <li>
              <span />
              Reshapes bone and addresses ankle/Achilles connections as needed
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="flatfoot-recovery">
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
            alt="Recovery from flat foot surgery"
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

          <h2 className="capitalize-text">Recovery from Flat Foot Surgery</h2>

          <p>
            You will be able to return home the same day as your operation.
            Your foot will be placed in a cast that you will wear from 4–6
            weeks.
          </p>

          <p>
            This is to immobilize your foot so that it has time to heal, as well
            as incentivize you to stay off your feet as much as possible,
            although you will be provided with crutches to help you out. Your
            pain levels will be controlled immediately after surgery and will
            diminish completely over the next few days following your procedure
            allowing you to walk short distances with the use of crutches. After
            another month, you will start some physical therapy exercises to
            help your foot regain its full function again.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Return home the same day as your operation</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Wear a cast for 4–6 weeks with crutches for support</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Elevate leg as much as possible for the first 2 weeks</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Begin physical therapy to regain full foot function</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS BANNER
      ===================================================== */}

      <section className="results-section" id="flatfoot-results">
        <div
          className="results-bg"
          style={{
            backgroundImage: `url(${IMAGES.walking})`
          }}
        />

        <div className="results-overlay" />

        <div className="flatfoot-container">
          <motion.div
            className="results-content"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">EXPECTED OUTCOMES</span>

            <h2 className="capitalize-text">Results from Flat Foot Surgery</h2>

            <p>
              There may be some swelling in your feet that can last anywhere
              from 6 months to a year, although the swelling is fairly minor
              after 6 months.
            </p>

            <p>
              During recovery from flat foot surgery Florida patients will
              notice there will be better weight distribution when they walk and
              less pain. Their feet will also gain strength and flexibility, and
              they should be able to return to their various activities between
              6 months to a year after surgery.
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
            YOUR CONSULTATION IN FLORIDA
          </span>

          <h2 className="capitalize-text">
            Your Consultation for Flat Foot Surgery
          </h2>

          <p>
            While having flat feet may not affect your life in any negative way,
            it is also possible that you are experiencing chronic pain and an
            impaired ability for regular daily activities. If you are interested
            in easing your pain and correcting other issues with your flat feet,
            then you will need to come in for a consultation with one of the
            surgeons at Florida Foot Institute, Regenerative Foot and Ankle Medicine. This will allow them to examine your
            feet and recommend a plan of action for flat foot surgery. Don't
            hesitate to contact us via phone or email for a consultation.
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

      <section className="faq-section" id="flatfoot-faq">
        <div className="flatfoot-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">FLAT FOOT SURGERY FAQ</span>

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

      {/* <section className="locations-section" id="flatfoot-locations">
        <div className="flatfoot-container">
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
