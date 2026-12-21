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

const danceInjuries = [
  {
    title: "Ankle Sprain",
    text: "Occurs when your ankle twists, rolls, or turns the wrong way, which can tear or stretch the ligaments of your ankle (moderate to severe). Symptoms include swelling, bruising, pain, redness, difficulty walking, and instability when shifting weight on the affected foot."
  },
  {
    title: "Achilles Tendonitis",
    text: "Occurs when there is an injury to the Achilles tendon, which connects the calf to the heel. Common for dancers doing lots of leaping or jumping on hard surfaces. Symptoms include pain, swelling, and stiffness in the tendon."
  },
  {
    title: "Dancer's Fracture",
    text: "Also known as a long spiral fracture of the distal metatarsal, this injury happens on the outside of the foot when a dancer rolls over their foot, usually en pointe or landing a jump. Symptoms include pain and swelling on the outside of the foot and trouble walking."
  },
  {
    title: "Dancer's Heel",
    text: "Also known as posterior impingement syndrome, this injury happens when tissue behind the ankle is compressed because of a bony formation, often triggered by an ankle sprain. Symptoms include pain, swelling, or inflammation behind the ankle."
  },
  {
    title: "Hammertoe",
    text: "Occurs when one or more toes bend and curl down instead of pointing forward, often from narrow shoes or repeated pressure. Signs include a permanently bent toe, difficulty moving the toe, and large calluses or corns."
  },
  {
    title: "Heel Spur",
    text: "A calcium deposit underneath or behind the heel bone causing a bony protrusion by as much as half an inch. Symptoms include swelling, pain, and inflammation in your heel."
  },
  {
    title: "Ingrown Toenail",
    text: "Happens when the toenail grows into the skin or skin grows over the nail edges, most commonly on the big toe. Signs include pain, inflammation, redness, pus, or fever."
  },
  {
    title: "Metatarsalgia",
    text: "Pain and inflammation on the ball of your foot, usually from overuse or repetition. Signs include sharp pain where toes meet the bottom of the foot, shooting pain or numbness in toes, feeling like you’re walking on a rock, or pain that resolves off your feet."
  },
  {
    title: "Neuroma",
    text: "A pinched nerve caused by tissue thickening on the ball of the foot, also known as Morton’s Neuroma. Signs include pain, burning sensations, or numbness on the bottom of the foot around the area below the toes."
  },
  {
    title: "Plantar Fasciitis",
    text: "Irritation or degeneration in the fascia on the bottom of your foot. Signs include slowly developing pain or burning on the bottom of the foot, pain under the heel or midfoot, morning sensitivity, or pain after standing."
  },
  {
    title: "Stress Fracture",
    text: "A hairline crack on the top of your foot, heel, or lower leg from repetitive impact. Signs include swelling, bruising, tenderness, or slowly increasing pain in the affected area at all times of the day."
  }
];

const faqItems = [
  {
    question: "Do I have a dance injury?",
    answer:
      "Since dancers train extensively, there is likely to be a familiar sense of soreness or aching after an intense workout. However, if the pain does not subside or grows even sharper, there is a chance a deeper injury is present. A loss of range of motion in your foot, ankle, knee, or hip can also signal an injury building in a particular area. Pay attention to changes in how you move and have it looked at as soon as possible."
  },
  {
    question: "How much does it cost to treat dance injuries?",
    answer:
      "There is a wide range of injuries that can happen to a dancer, from minor sprains to torn ligaments. Your insurance should cover treatment for some or all of your injury. However, if you struggle with your insurance deductible or do not have insurance, financing and payment options are available. Make sure to inquire during your consultation."
  }
];

const sectionNavItems = [
  { id: "dance-overview", label: "Overview" },
  { id: "dance-about", label: "What Are Dance Injuries?" },
  { id: "dance-types", label: "Types of Dance Injuries" },
  { id: "dance-benefits", label: "Benefits of Treatments" },
  { id: "dance-recovery", label: "Dance Injury Recovery" },
  { id: "dance-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "dance-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function DanceInjuryTreatmentsPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("dance-overview");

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
          aria-label="Dance injury treatments page sections"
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

      <section className="service-hero" id="dance-overview">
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

            <h1 className="capitalize-text">Dance Injury Treatments</h1>

            <p>
              Specialized diagnosis and tailored treatment plans at Gotham
              Footcare to heal dance-related injuries, protect long-term
              mobility, and get you back on your feet safely.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT ARE DANCE INJURIES?
      ===================================================== */}

      <section className="intro-section" id="dance-about">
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
            <span className="eyebrow">UNDERSTANDING DANCE INJURIES</span>

            <h2 className="capitalize-text">What are Dance Injuries?</h2>

            <p>
              While dancing may look fluid and graceful, it requires intense
              practice, training, and stamina—along with strong muscles and
              great flexibility. Because dancers use repetitive motions and
              train for hours at a time, joints and muscles can become overused
              and fatigued, causing strain in tissues, ligaments, tendons, and
              bones.
            </p>

            <p>
              Injuries can range from minor bruising to seriously torn
              ligaments. Many dance injuries need treatment, so diagnosing what
              you have as soon as possible is essential to begin correcting the
              issue.
            </p>

            <a href="#dance-types" className="text-link">
              Explore Types of Dance Injuries
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          TYPES OF DANCE INJURIES (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="dance-types">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">COMMON CONDITIONS</span>

            <h2 className="capitalize-text">Types of Dance Injuries</h2>

            <p>
              The expert medical specialists at Florida Foot Institute, Regenerative Foot and Ankle Medicine are trained to
              treat a host of dance injuries, including:
            </p>
          </motion.div>

          <div className="options-grid">
            {danceInjuries.map((item, index) => (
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
                <span>{String(index + 1).padStart(2, "0")}</span>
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

      <section className="editorial-section" id="dance-benefits">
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
            Benefits of Treatments for Dance Injuries
          </h2>

          <p>
            The biggest benefit of diagnosing your dance injury as soon as
            possible is that it can lessen the amount of time you will need to
            spend away from dancing.
          </p>

          <p>
            In addition, it can keep a minor injury from turning into a more
            serious one that can affect your overall mobility for an extended
            length of time.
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
            alt="Early diagnosis and treatment for dance injuries"
          />
        </motion.div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="dance-recovery">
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
            alt="Recovery timeline for dance injuries"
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

          <h2 className="capitalize-text">Recovery from Dance Injuries</h2>

          <p>
            Despite the many different kinds of injuries that can occur in a
            dancer, they all have one thing in common: they need time to heal.
            Trying to rush through an injury may affect your continued mobility
            as a dancer in the long term.
          </p>

          <p>
            Your doctor at Florida Foot Institute, Regenerative Foot and Ankle Medicine creates a specific treatment plan to
            restore function and get you back to dancing as quickly and safely
            as possible. Recovery may take from a few weeks to several months,
            and some injuries may reoccur if you do not give yourself the time
            needed to fully heal.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Typical timeline: a few weeks to several months</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Personalized plans designed to restore full function</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Allow full healing time to help prevent re-injury</span>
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
            Schedule a Dance Injury Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices for an accurate
            diagnosis and a treatment plan built to get you back to dancing
            safely.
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

      <section className="faq-section" id="dance-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">DANCE INJURIES FAQS</span>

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

      {/* <section className="locations-section" id="dance-locations">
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
