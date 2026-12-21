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

const symptomItems = [
  [
    "01",
    "Itchiness",
    "Often the most noticeable symptom, especially between the toes and after removing shoes and socks."
  ],
  [
    "02",
    "Scaly, Peeling, or Cracked Skin",
    "The skin, particularly between the toes, can become dry, flaky, and start to peel or even crack."
  ],
  [
    "03",
    "Rash",
    "You might develop a red, inflamed rash on your feet. The color may vary depending on your skin tone."
  ],
  [
    "04",
    "A Burning or Stinging Sensation",
    "The affected area may feel like it's burning or stinging."
  ],
  [
    "05",
    "Blisters",
    "In some cases, small blisters can form on your feet."
  ]
];

const benefitItems = [
  [
    "01",
    "Physical Relief",
    "Anti-fungal treatments quickly target the fungus that causes itching, burning, and stinging—giving you freedom from the constant urge to scratch."
  ],
  [
    "02",
    "Improved Appearance",
    "Clearing up cracked, scaly skin and promoting healthy skin helps you feel comfortable showing off your feet in sandals again."
  ],
  [
    "03",
    "Reduced Risk of Spreading",
    "Athlete's foot is highly contagious. Fast treatment helps prevent it from spreading to other parts of your body or to other people."
  ],
  [
    "04",
    "Mental Wellbeing",
    "By eliminating constant itching and discomfort, you gain peace of mind and can focus on your day without distraction."
  ]
];

const faqItems = [
  {
    question: "What is the most effective treatment for Athlete’s Foot?",
    answer:
      "Keeping your feet clean and dry and using an anti-fungal medication is the best way to effectively and efficiently treat your athlete's foot. At Florida Foot Institute, Regenerative Foot and Ankle Medicine, we offer a variety of proven, effective athlete's foot treatments to ensure fast and lasting relief."
  },
  {
    question: "Can you ever fully get rid of Athlete’s Foot?",
    answer:
      "Yes, most cases of athlete's foot can be cured completely through medicated treatments and good hygiene."
  },
  {
    question: "Should I see a foot doctor for my Athlete’s Foot?",
    answer:
      "If you are experiencing symptoms and over-the-counter medications have not provided the relief you need, you should consult a doctor to receive prescription care."
  },
  {
    question: "Should I wear socks to bed with Athlete’s Foot?",
    answer:
      "Wearing socks to bed can keep the fungus from spreading to other parts of your body or to your partner."
  }
];

const sectionNavItems = [
  { id: "af-overview", label: "Overview" },
  { id: "af-about", label: "What Is Athlete’s Foot?" },
  { id: "af-causes", label: "Causes" },
  { id: "af-complications", label: "Complications" },
  { id: "af-symptoms", label: "Symptoms" },
  { id: "af-benefits", label: "Benefits" },
  { id: "af-treatment", label: "Treatment" },
  { id: "af-recovery", label: "Results & Recovery" },
  { id: "af-risks", label: "Risks" },
  { id: "af-faq", label: "FAQs" },
  { id: "consultation", label: "Consultation" },
  { id: "af-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function AthletesFootTreatmentPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("af-overview");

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
          aria-label="Athlete's foot treatment page sections"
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

      <section className="service-hero" id="af-overview">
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

            <h1 className="capitalize-text">Athlete's Foot Treatment</h1>

            <p>
              Athlete's foot is a fungal infection that causes dry, itchy skin
              around the soles of the feet and between the toes. Dr. Miguel
              Cunha and the physicians at Florida Foot Institute, Regenerative Foot and Ankle Medicine can prescribe
              effective medication to eliminate it.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS ATHLETE’S FOOT?
      ===================================================== */}

      <section className="intro-section" id="af-about">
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
            <span className="eyebrow">TINEA PEDIS</span>

            <h2 className="capitalize-text">What is Athlete’s Foot?</h2>

            <p>
              Athlete’s foot, medically known as tinea pedis, is a prevalent
              fungal infection that affects the feet. It thrives in warm, moist
              environments and most commonly develops between the toes or on the
              soles of the feet. The initial signs of athlete's foot often
              include itching, dryness, and scaling of the skin.
            </p>

            <p>
              In more severe cases, the infection can progress to inflammation,
              develop cracks in the skin, and even cause blisters to form. The
              name "athlete's foot" stems from the fact that athletes are more
              prone to this condition due to the combination of sweaty feet and
              frequent use of shared facilities where the fungus can easily
              spread.
            </p>

            <a href="#af-treatment" className="text-link">
              Explore Treatment Options
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          CAUSES (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="af-causes">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist diagnosing athlete's foot"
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
          <span className="eyebrow">CAUSES</span>

          <h2 className="capitalize-text">What Causes Athlete’s Foot?</h2>

          <p>
            Athlete's foot is a common fungal infection caused by a group of
            microscopic organisms called dermatophytes. These fungi thrive in
            warm, moist environments and feed on keratin, the protein that makes
            up hair, skin, and nails.
          </p>

          <p>
            Similar to ringworm and jock itch, athlete's foot flourishes in
            dark, damp conditions. This is why damp socks and the insides of
            shoes can create a breeding ground for fungal growth, eventually
            leading to infection.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          COMPLICATIONS (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="af-complications">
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
          <span className="eyebrow">COMPLICATIONS</span>

          <h2 className="capitalize-text">
            What Are Complications Caused by Athlete’s Foot?
          </h2>

          <p>
            Untreated athlete's foot can lead to a number of complications. The
            compromised skin develops cracks and blisters and becomes vulnerable
            to secondary bacterial infections, which can worsen discomfort and
            potentially require additional antibiotic treatment.
          </p>

          <p>
            In some cases, an allergic reaction to the fungal infection itself
            can develop when proteins from the fungus enter the bloodstream—an
            "id reaction" that causes blistering on the fingers or toes, even in
            areas not directly affected by the original infection. Fungal nail
            infections (onychomycosis) can also develop with or without initial
            symptoms, highlighting the importance of prompt treatment.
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
            alt="Preventing complications from athlete's foot"
          />
        </motion.div>
      </section>

      {/* =====================================================
          SYMPTOMS (BENEFITS GRID)
      ===================================================== */}

      <section className="benefits-section" id="af-symptoms">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">SYMPTOMS</span>

            <h2 className="capitalize-text">
              What Symptoms Does Athlete’s Foot Treatment Address?
            </h2>

            <p>
              Ranging from mild to severe, athlete’s foot symptoms include:
            </p>
          </motion.div>

          <div className="benefits-grid">
            {symptomItems.map(([number, title, text], index) => (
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
          BENEFITS (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="af-benefits">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">BENEFITS</span>

            <h2 className="capitalize-text">
              What Are the Benefits of Athlete’s Foot Treatment?
            </h2>

            <p>
              Treating athlete's foot isn't just about getting rid of itchy
              feet—it benefits both your body and mind.
            </p>
          </motion.div>

          <div className="options-grid">
            {benefitItems.map(([number, title, text], index) => (
              <motion.article
                className="option-card"
                key={title}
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
                <span>{number}</span>
                <h3 className="capitalize-text">{title}</h3>
                <p>{text}</p>
                <ArrowRight size={17} />
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          TREATMENT & PREVENTION (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="af-treatment"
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
          <span className="eyebrow">TREATMENT &amp; PREVENTION</span>

          <h2 className="capitalize-text">How Is Athlete’s Foot Treated?</h2>

          <p>
            To minimize exposure in public spaces like pools or showers, avoid
            walking barefoot and practice daily foot hygiene: wash thoroughly
            with soap and water, dry completely (especially between the toes),
            and change socks frequently if your feet sweat excessively.
          </p>

          <p>
            In its early stages, athlete's foot is often treatable with
            over-the-counter anti-fungal powders, creams, sprays, or lotions.
            For moderate cases, a doctor might prescribe a stronger topical
            medication, and in severe instances, oral anti-fungal medications
            may be necessary.
          </p>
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
            alt="Prescription anti-fungal treatment for athlete's foot"
          />
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS & RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="af-recovery">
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
            alt="Recovery from athlete's foot treatment"
          />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">RESULTS &amp; RECOVERY</span>

          <h2 className="capitalize-text">
            How Long Do Results Take?
          </h2>

          <p>
            Depending on the severity of your athlete's foot, you should expect
            to see it completely resolved within one to four weeks. While you
            may notice relief from burning and itching within a few days of
            consistent application, sticking to your full treatment schedule
            ensures the fungus is fully eradicated and prevented from returning.
          </p>

          <p>
            If your symptoms do not improve within the first week or so, contact
            us so we can make any necessary adjustments to your treatment.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Initial relief from burning and itching in a few days</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Complete resolution typically in 1 to 4 weeks</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Finish the full schedule to prevent recurrence</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RISKS, CANDIDATES & COST (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="af-risks">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">GOOD TO KNOW</span>

            <h2 className="capitalize-text">
              Risks, Candidates &amp; Treatment Cost
            </h2>
          </motion.div>

          <div className="diagnosis-grid">
            <div>
              <h3 className="capitalize-text">Risks of Treatment</h3>
              <p>
                Treatment is generally safe and effective. Some patients
                experience minor temporary redness, stinging, or burning at the
                application site. Rarely, allergic reactions with spreading
                itchiness, redness, and swelling can occur—stop use and consult
                your doctor right away. Let us know if you have sensitive skin
                to explore hypoallergenic options.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">Who Is a Candidate?</h3>
              <p>
                If you are experiencing athlete's foot symptoms, you are likely
                a candidate for treatment. During your consultation, your foot
                care specialist will assess your condition, symptoms, and
                medical history to determine the best plan for you.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">How Much Does It Cost?</h3>
              <p>
                The cost of Athlete's Foot treatment varies depending on the
                type of medication used. During your consultation, we will
                discuss all details of your treatment plan, including cost.
              </p>
            </div>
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
            Schedule an Athlete’s Foot Consultation
          </h2>

          <p>
            We are New York City's premier foot care specialists, offering
            comprehensive and advanced care for a variety of conditions. Don't
            let athlete's foot prevent you from living comfortably and
            confidently.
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

      <section className="faq-section" id="af-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">ATHLETE’S FOOT FAQS</span>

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

      {/* <section className="locations-section" id="af-locations">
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
