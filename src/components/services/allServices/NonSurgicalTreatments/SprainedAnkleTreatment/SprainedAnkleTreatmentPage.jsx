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

const sprainGrades = [
  {
    title: "Grade 1",
    text: "Partial tear of a ligament with mild stretching and tenderness."
  },
  {
    title: "Grade 2",
    text: "Incomplete tear of a ligament with moderate functional impairment."
  },
  {
    title: "Grade 3",
    text: "Complete tear and loss of integrity of a ligament."
  }
];

const diagnosticTools = [
  {
    title: "Digital X-Rays",
    text: "Done in-office to rule out any bone injury and can instantly be reviewed with the patient."
  },
  {
    title: "In-Office Sonogram",
    text: "Evaluation of the ligaments and tendons allows for visualization of any soft tissue pathology."
  },
  {
    title: "CT or MRI Scan",
    text: "For severe ankle trauma, or when conservative therapy is not effective, allows for proper visualization of both bone and soft tissue."
  }
];

const treatmentByGrade = [
  {
    title: "Mild or Grade 1 Ankle Injuries",
    text: "Early management via Rest, Ice, Compression, and Elevation (RICE). Limiting physical activity. Non-steroidal anti-inflammatory drugs can help alleviate the pain and reduce swelling."
  },
  {
    title: "Moderate or Grade 2 Ankle Injuries",
    text: "Same as a Grade 1 injury with the addition of a supportive device such as an elastic bandage, ankle stabilizer, or air cast."
  },
  {
    title: "Severe or Grade 3 Ankle Injuries",
    text: "Further immobilization or offloading of the ankle joint may be necessary using a removable walking boot or plaster casting with crutches to assist with ambulation. Rarely, an ankle sprain may require surgical intervention."
  },
  {
    title: "Physical Therapy & Rehab",
    text: "Physical therapy along with muscle strengthening and range of motion exercises will aid in the treatment of ankle sprains and assist in restoring full function after an injury."
  }
];

const preventionTips = [
  [
    "01",
    "Supportive Shoe Gear",
    "A lace-up shoe or sneaker is recommended. Avoid slip-on shoes, wedges or high heels, and shoes that allow excess movement inside."
  ],
  [
    "02",
    "Watch Your Surroundings",
    "Always be cognizant of your surroundings and avoid uneven surfaces, especially curbs when crossing the street."
  ],
  [
    "03",
    "Warm-Up & Stretch",
    "When exercising, allow for proper warm-up and stretching and avoid overuse."
  ],
  [
    "04",
    "Timely Treatment",
    "Prompt treatment of an acute ankle sprain decreases the risk for chronic ankle instability."
  ]
];

const faqItems = [
  {
    question: "How long does a sprained ankle take to heal?",
    answer:
      "A minor sprained ankle can heal within one to three weeks, while a more severe sprain may take 6 to 12 weeks or even longer to fully recover."
  },
  {
    question: "Does cryotherapy treatment help a sprained ankle?",
    answer:
      "Cryotherapy, or ice therapy, can be very effective in reducing pain and inflammation during the initial stages of a sprained ankle."
  }
];

const sectionNavItems = [
  { id: "ankle-overview", label: "Overview" },
  { id: "ankle-about", label: "What Is It?" },
  { id: "ankle-symptoms", label: "Symptoms" },
  { id: "ankle-diagnosis", label: "Diagnosis" },
  { id: "ankle-recovery", label: "Recovery" },
  { id: "ankle-treatment", label: "Treatment" },
  { id: "ankle-prevention", label: "Prevention" },
  { id: "ankle-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "ankle-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function SprainedAnkleTreatmentPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("ankle-overview");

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
          aria-label="Sprained ankle treatment page sections"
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

      <section className="service-hero" id="ankle-overview">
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

            <h1 className="capitalize-text">Sprained Ankle Treatment</h1>

            <p>
              Ankle sprains are a very common injury seen in both athletic and
              non-athletic patients, with more than 3 million reported cases per
              year in the United States. Get personalized care at Gotham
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
          INTRO: WHAT IS A SPRAINED ANKLE?
      ===================================================== */}

      <section className="intro-section" id="ankle-about">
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
            <span className="eyebrow">UNDERSTANDING THE INJURY</span>

            <h2 className="capitalize-text">What is a Sprained Ankle?</h2>

            <p>
              Ligaments help stabilize the ankle joint and prevent excess
              motion. Ankle injuries occur when ligaments are stretched beyond
              their normal range of motion and the ankle moves in an awkward
              motion beyond the normal range of that joint.
            </p>

            <p>
              The most common mechanism of an ankle sprain is a combination of
              plantarflexion and inversion, or a downward-inward motion of the
              foot about the ankle. When this takes place, the 3 main outer
              ankle ligaments stretch or tear depending on the severity. With
              severe ankle injuries, fractures and joint displacement can occur.
            </p>

            <a href="#ankle-treatment" className="text-link">
              Explore Treatment by Grade
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          SPRAIN GRADES (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section">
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
          <span className="eyebrow">INJURY GRADING</span>

          <h2 className="capitalize-text">Ankle Sprain Severity Grades</h2>

          <p>
            Ankle sprains are graded based on the severity and degree of
            ligamentous injury.
          </p>
        </motion.div>

        <div className="symptom-grid">
          {sprainGrades.map((grade, index) => (
            <motion.div
              key={grade.title}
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
                delay: index * 0.08
              }}
            >
              <span className="symptom-number">0{index + 1}</span>
              <h3 className="capitalize-text">{grade.title}</h3>
              <p>{grade.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          SYMPTOMS & BENEFITS (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="ankle-symptoms">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist examining a sprained ankle"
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
          <span className="eyebrow">SYMPTOMS</span>

          <h2 className="capitalize-text">
            What are the symptoms of a sprained ankle?
          </h2>

          <p>
            Ankle sprains present with pain to the outer ankle area. Redness and
            swelling may occur. There will be pain and tenderness on palpation,
            weight bearing, and joint motion, and range of motion of the ankle
            and foot will also be limited.
          </p>

          <p>
            <strong>Benefits of Choosing Florida Foot Institute, Regenerative Foot and Ankle Medicine:</strong> Our
            personalized treatment approach focuses on reducing pain and
            swelling, improving stability and function in your ankle, and
            ensuring a fast and complete recovery. Dr. Cunha and his team have
            extensive experience diagnosing and treating all types of ankle
            sprains.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          DIAGNOSIS (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="ankle-diagnosis">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">DIAGNOSIS</span>

            <h2 className="capitalize-text">
              How is a Sprained Ankle Diagnosed?
            </h2>

            <p>
              At our practice in Florida, ankle sprains are evaluated with a
              careful history, a thorough physical exam, and a 12-step approach
              starting at the knee and working down to the ankle and foot so a
              high spiral fracture of the fibula is never missed.
            </p>
          </motion.div>

          <div className="diagnosis-grid">
            {diagnosticTools.map((tool) => (
              <div key={tool.title}>
                <h3 className="capitalize-text">{tool.title}</h3>
                <p>{tool.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          TREATMENT EXPECTATIONS & RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="ankle-recovery">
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
            alt="Recovery from a sprained ankle"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">RECOVERY PROCESS</span>

          <h2 className="capitalize-text">
            What to Expect from Treatment &amp; Recovery
          </h2>

          <p>
            The initial steps involve the <strong>RICE protocol</strong> (Rest,
            Ice, Compression, Elevation) during the first 24 to 48 hours.
            Depending on severity, a walking boot, splint, or bandage may be
            used alongside pain management, ultrasound or electrical
            stimulation, and crucial physical therapy exercises for strength,
            flexibility, and balance.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>First few days: significant reduction in pain and swelling</span>
            </div>
            <div>
              <strong>02</strong>
              <span>2 to 3 weeks: improved mobility and range of motion</span>
            </div>
            <div>
              <strong>03</strong>
              <span>4 to 12 weeks: full recovery and return to normal activities</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RISKS, CANDIDATES & COST (RESULTS BANNER)
      ===================================================== */}

      <section className="results-section">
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
            <span className="eyebrow">RISKS OF IGNORING A SPRAIN</span>

            <h2 className="capitalize-text">
              Why Prompt Treatment Matters
            </h2>

            <p>
              Leaving a sprained ankle untreated can lead to chronic ankle
              instability—leaving the ankle loose, weak, and prone to future
              sprains. It can also increase your risk of developing arthritis in
              the joint later in life, and pain, swelling, and stiffness can
              linger for months or even years.
            </p>

            <p>
              Anyone experiencing pain, swelling, difficulty walking, or
              recurrent sprains can benefit from our expert care. We provide a
              transparent cost estimate before you begin treatment, tailored to
              your sprain severity and Dr. Cunha’s recommended plan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          TREATMENT OPTIONS BY GRADE (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="ankle-treatment">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">ANKLE SPRAIN TREATMENT</span>

            <h2 className="capitalize-text">
              How do you treat a sprained ankle?
            </h2>

            <p>
              Treatment of ankle injuries depends on the extent of the injury.
              Proper grading dictates the best treatment course of action.
            </p>
          </motion.div>

          <div className="options-grid">
            {treatmentByGrade.map((item, index) => (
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
          PREVENTION (BENEFITS GRID)
      ===================================================== */}

      <section className="benefits-section" id="ankle-prevention">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">PREVENTION</span>

            <h2 className="capitalize-text">
              How do I prevent future ankle sprains?
            </h2>

            <p>
              It is almost impossible to prevent all types of injuries, but with
              proper precautions we can help limit the risks.
            </p>
          </motion.div>

          <div className="benefits-grid">
            {preventionTips.map(([number, title, text], index) => (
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
                  delay: (index % 2) * 0.06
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
            WHY CHOOSE Florida Foot Institute, Regenerative Foot and Ankle Medicine
          </span>

          <h2 className="capitalize-text">
            Schedule a Sprained Ankle Consultation
          </h2>

          <p>
            Dr. Cunha and the Florida Foot Institute, Regenerative Foot and Ankle Medicine team provide convenient Midtown
            and Florida care with transparent pricing and
            personalized recovery plans.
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

      <section className="faq-section" id="ankle-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">SPRAINED ANKLE FAQS</span>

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

      {/* <section className="locations-section" id="ankle-locations">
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
