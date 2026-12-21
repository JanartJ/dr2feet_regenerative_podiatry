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

const injuryTypes = [
  {
    title: "Achilles Tendinopathies",
    text: "This condition occurs when there is an injury to the Achilles tendon, which connects the calf to the heel. It’s caused by overusing the Achilles tendon—common for runners wearing incorrect shoes, using improper technique, changing routines, or running on hard or sloped surfaces—and can lead to Achilles tendonitis. Signs include pain, swelling, and stiffness in the tendon."
  },
  {
    title: "Metatarsalgia",
    text: "Manifests with pain and inflammation on the ball of your foot, usually from overuse or repetition. Signs include sharp pain behind your toes on the bottom of your foot, shooting pain or numbness in your toes, feeling like you’re walking on a rock, or pain while running that goes away when off your feet."
  },
  {
    title: "Fat Pad Syndrome",
    text: "Affects your knee and causes pain due to pinching of the soft tissue under your kneecap (patella) and either the thigh bone or shin bones. Signs include swelling around the knee, pain straightening the knee down the leg, pain during long periods of walking, kicking, or squatting, or pain in shoes like high heels."
  },
  {
    title: "Plantar Fasciitis",
    text: "One of the most common foot injuries, referring to irritation or degeneration in the fascia on the bottom of your foot. Signs include slowly developing pain or a burning sensation on the bottom of the foot, pain under the heel or midfoot, increased sensitivity when getting up in the morning, or pain after standing."
  },
  {
    title: "Stress Fracture",
    text: "Occurs when a hairline crack forms in one or more bones of your foot, heel, or lower leg, usually due to repetitive running impact. Signs include swelling, bruising, tenderness, or slowly increasing pain in the affected area at all times of the day."
  }
];

const faqItems = [
  {
    question: "Do I have a runner’s injury?",
    answer:
      "Generally speaking, you will likely experience aching and soreness from your regular routine of running, so it’s important to pay attention to your body when the pain doesn’t subside, or is always present, particularly at the beginning of a workout. You may also notice a loss of motion or sharp pains associated with certain movements. If you do not break up your running with other kinds of workouts, the constant repetitive motion—especially on hard surfaces—may begin to wear and tear on your body."
  },
  {
    question: "How much does it cost to treat runners’ injuries?",
    answer:
      "Depending on the severity of your injury, the location, and the type of treatment needed, the cost will change from person to person. Most medical injuries are covered at least in part if not in full by your insurance provider. However, if you do not have insurance or may struggle with your deductible, there are payment plans or financing available. Make sure to ask about these options during your consultation at Florida Foot Institute, Regenerative Foot and Ankle Medicine."
  }
];

const sectionNavItems = [
  { id: "runners-overview", label: "Overview" },
  { id: "runners-about", label: "What Are Runners’ Injuries?" },
  { id: "runners-types", label: "Types of Injuries" },
  { id: "runners-benefits", label: "Benefits of Treatments" },
  { id: "runners-recovery", label: "Recovery" },
  { id: "consultation", label: "Consultation" },
  { id: "runners-faq", label: "FAQs" },
  { id: "runners-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function RunnersInjuriesPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("runners-overview");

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
          aria-label="Runners' injuries page sections"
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

      <section className="service-hero" id="runners-overview">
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

            <h1 className="capitalize-text">Runners’ Injuries</h1>

            <p>
              Accurate diagnosis and tailored treatment at Florida Foot Institute, Regenerative Foot and Ankle Medicine to
              heal running-related injuries, prevent future setbacks, and keep
              you moving comfortably.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT ARE RUNNERS’ INJURIES?
      ===================================================== */}

      <section className="intro-section" id="runners-about">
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
            <span className="eyebrow">UNDERSTANDING RUNNING INJURIES</span>

            <h2 className="capitalize-text">What Are Runners’ Injuries?</h2>

            <p>
              While there are many health benefits to running or jogging, the
              repetitive motion involved (particularly when you’re logging
              hundreds of miles or more each week) can cause damage to your
              muscles, joints, ligaments, and tendons in your feet, ankles,
              knees, calves, thighs, hips, and even your back.
            </p>

            <p>
              This range of issues can vary from minor bruising and swelling to
              more serious injuries such as torn muscles or fractured bones. It
              is important to correctly diagnose the specific type of injury you
              may have so you can receive the right treatment.
            </p>

            <a href="#runners-types" className="text-link">
              Explore Types of Runners’ Injuries
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          TYPES OF RUNNERS’ INJURIES (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="runners-types">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">COMMON CONDITIONS</span>

            <h2 className="capitalize-text">Types of Runners’ Injuries</h2>

            <p>
              Florida Foot Institute, Regenerative Foot and Ankle Medicine can diagnose and treat all of the following
              running-related medical conditions:
            </p>
          </motion.div>

          <div className="options-grid">
            {injuryTypes.map((item, index) => (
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
          BENEFITS OF TREATMENTS (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="runners-benefits">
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
            Benefits of Treatments for Runners’ Injuries
          </h2>

          <p>
            While running in and of itself shouldn’t be harmful, there are still
            proper running techniques to learn and follow that will help
            minimize possible injuries. It’s also important to slowly increase
            the distance you run so as not to put extra stress on your body.
          </p>

          <p>
            Treating your running injury does more than just ease pain or
            restore range of motion—it allows you to keep running. It can also
            reduce the chances for a more serious injury that may take years to
            recover from, keeping you from an activity that you love.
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
            alt="Runner staying active with proper injury treatment"
          />
        </motion.div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="runners-recovery">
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
            alt="Recovery timeline for runners' injuries"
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

          <h2 className="capitalize-text">Recovery from Runners’ Injuries</h2>

          <p>
            While there is a wide variety of medical issues that can confront
            runners, most of them require time to heal. This is because the
            health of our feet, ankles, knees, and legs is essential to our
            continued mobility.
          </p>

          <p>
            Whatever treatment plan your doctor at Florida Foot Institute, Regenerative Foot and Ankle Medicine curates for
            you, it is designed to carefully restore function to whatever
            ailment you have. This means that the timeline will usually take
            from a few weeks to several months. It’s important to be patient
            with yourself to have a successful recovery.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Typical timeline: a few weeks to several months</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Personalized plans designed to carefully restore function</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Gradual return to mileage helps prevent re-injury</span>
            </div>
          </div>
        </motion.div>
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
            Your Consultation for Runners’ Injuries
          </h2>

          <p>
            Because runners’ injuries have such a wide array of possibilities,
            it’s essential to speak to a doctor, diagnose exactly what your
            injury is, and begin treatment as soon as possible. Call or email
            our New York City runners’ injury specialists anytime to get
            started on stopping further harm to your body.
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

      <section className="faq-section" id="runners-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">RUNNERS’ INJURIES FAQS</span>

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

      {/* <section className="locations-section" id="runners-locations">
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
