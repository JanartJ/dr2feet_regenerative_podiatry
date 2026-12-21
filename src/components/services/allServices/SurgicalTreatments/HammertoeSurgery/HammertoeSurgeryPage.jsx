import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";

import "../ServicePage.css";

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

const causeItems = [
  [
    "01",
    "Congenital Deformities",
    "Structural deformities present at birth that affect the alignment and mechanics of the toes."
  ],
  [
    "02",
    "Nature (Genetics)",
    "Genetic inheritance can lead to ligamentous laxity, which means loose ligaments supporting the toe joints."
  ],
  [
    "03",
    "Nurture (Mechanical Factors)",
    "Mechanical factors such as activity and/or tight fitting shoes that can lead to arthritis and toe contraction."
  ]
];

const nonsurgicalOptions = [
  {
    title: "Shoe Gear Modification",
    text: "Using wider shoes with larger, higher toe boxes to alleviate pressure on the flexed toe."
  },
  {
    title: "Splinting & Cushioning",
    text: "Splinting, strapping, cushioning, and padding of the hammertoes to reduce friction and irritation."
  },
  {
    title: "Custom Orthotics",
    text: "Custom orthotics designed to stabilize the foot and slow progression of the deformity."
  },
  {
    title: "Activity Modification",
    text: "Avoidance of activities that aggravate symptoms and place unnecessary stress on the toes."
  },
  {
    title: "Anti-Inflammatory Medications",
    text: "Anti-inflammatory medications for periodic relief of painful symptoms and swelling."
  },
  {
    title: "Physical Therapy",
    text: "Targeted physical therapy to calm the inflammatory process and support foot mechanics."
  }
];

const sectionNavItems = [
  { id: "hammertoe-overview", label: "Overview" },
  { id: "hammertoe-about", label: "What Is a Hammer Toe" },
  { id: "hammertoe-causes", label: "Causes" },
  { id: "hammertoe-treatment", label: "How It's Treated" },
  { id: "hammertoe-surgery", label: "Surgery Performance" },
  { id: "hammertoe-recovery", label: "Recovery" },
  { id: "consultation", label: "Consultation" },
  { id: "hammertoe-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function HammertoeSurgeryPage() {
  const [activeSection, setActiveSection] = useState("hammertoe-overview");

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
          aria-label="Hammertoe surgery page sections"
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

      <section className="service-hero" id="hammertoe-overview">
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

            <h1 className="capitalize-text">Hammertoe Surgery</h1>

            <p>
              The flexed position of hammertoe deformities can cause pain and
              discomfort. Patients in New York and surrounding areas can find
              relief with NYC Podiatrist Dr. Miguel Cunha and the team at Gotham
              Footcare.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS A HAMMER TOE?
      ===================================================== */}

      <section className="intro-section" id="hammertoe-about">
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
            <span className="eyebrow">UNDERSTANDING THE DEFORMITY</span>

            <h2 className="capitalize-text">What is a Hammer Toe?</h2>

            <p>
              Hammer toes are contractions of the toe caused by a muscular
              imbalance in the foot where the tendons on the bottom of the foot
              over power the tendons on the top of the foot.
            </p>

            <p>
              As the toes contract they may become permanently bent in a flexed
              position. This deformity often causes pain when wearing closed toe
              shoes when the bent toe begins to rub against the top of the shoe.
              The friction can cause a corn to develop.
            </p>

            <a href="#hammertoe-treatment" className="text-link">
              Explore Treatment Options
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          CAUSES (BENEFITS GRID STYLE)
      ===================================================== */}

      <section className="benefits-section" id="hammertoe-causes">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">UNDERSTANDING THE ORIGIN</span>

            <h2 className="capitalize-text">What Causes Hammer Toes?</h2>

            <p>Several different things can cause hammer toes:</p>
          </motion.div>

          <div className="benefits-grid">
            {causeItems.map(([number, title, text], index) => (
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
          HOW ARE HAMMER TOES TREATED? (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="hammertoe-treatment">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">CONSERVATIVE CARE</span>

            <h2 className="capitalize-text">How Are Hammer Toes Treated?</h2>

            <p>
              Here at Florida Foot Institute, Regenerative Foot and Ankle Medicine in NYC Hammertoe treatment begins by
              correcting the faulty foot mechanics that cause the hammertoe to
              develop. The emphasis is also on relieving painful symptoms
              through anti-inflammatory medications and through relieving the
              pressure caused from the shoe. Early treatment focuses on
              conservative methods such as converting from a pointed-toe low toe
              box shoe to wider, high toe box shoes to alleviate the pressure.
            </p>
          </motion.div>

          <div className="options-grid">
            {nonsurgicalOptions.map((item, index) => (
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
          HOW IS SURGERY PERFORMED? (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="hammertoe-surgery">
        <div className="split-image">
          <motion.img
            src={IMAGES.procedure}
            alt="Hammertoe surgical correction"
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
          <span className="eyebrow">SURGERY PERFORMANCE</span>

          <h2 className="capitalize-text">How Is Surgery Performed?</h2>

          <p>
            Hammertoe Surgery can become necessary if conservative measures fail
            to control the symptoms. Florida Foot Institute, Regenerative Foot and Ankle Medicine’s main goal of hammer toe
            surgery is to relieve the pain associated with the deformity and
            correct the position of the toe.
          </p>

          <p>
            At our practice in Florida Hammertoe surgery is performed as an
            outpatient procedure, under monitored IV anesthesia. A typical
            surgery aims to remove the hammertoe, to realign the bones that make
            up the toe, and to balance the forces so the deformity does not
            return. There are many different surgical techniques to correct
            hammer toe deformities, including minimally invasive hammertoe
            surgery, and the right one depends on the severity of the cause of
            the hammertoe.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Outpatient procedure under monitored IV anesthesia
            </li>
            <li>
              <span />
              Realigns the bones and balances tendon forces
            </li>
            <li>
              <span />
              Includes minimally invasive hammertoe surgery options
            </li>
            <li>
              <span />
              Tailored to the severity and cause of the deformity
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="hammertoe-recovery">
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
            alt="Post-operative recovery after hammertoe surgery"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">POST-OPERATIVE CARE</span>

          <h2 className="capitalize-text">Focused on a Speedy Recovery</h2>

          <p>
            The surgeons at Florida Foot Institute, Regenerative Foot and Ankle Medicine are exceptionally trained to
            thoroughly evaluate the biomechanical nature of the hammertoe
            deformity to properly correct the condition.
          </p>

          <p>
            As always, care post-surgery is very important, and at Gotham
            Footcare we are equally focused on helping with a speedy recovery.
            Typically, after hammer toe surgery NYC patients require three to
            four weeks in a post-operative boot or shoe.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Thorough biomechanical evaluation and planning</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Same-day outpatient surgical care</span>
            </div>
            <div>
              <strong>03</strong>
              <span>3 to 4 weeks in a post-operative boot or shoe</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Ongoing support for a smooth recovery</span>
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
            SCHEDULE YOUR CONSULTATION
          </span>

          <h2 className="capitalize-text">
            Find Relief at Florida Foot Institute, Regenerative Foot and Ankle Medicine
          </h2>

          <p>
            Led by NYC Podiatrist Dr. Miguel Cunha, our team at the Midtown and
            Florida offices of Florida Foot Institute, Regenerative Foot and Ankle Medicine is ready to evaluate
            your hammertoe deformity and build the right treatment plan.
          </p>

          <button className="gold-button" type="button">
            Book an Appointment
            <ArrowRight size={17} />
          </button>
        </motion.div>
      </section>

      {/* =====================================================
          LOCATIONS
      ===================================================== */}

      {/* <section className="locations-section" id="hammertoe-locations">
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
