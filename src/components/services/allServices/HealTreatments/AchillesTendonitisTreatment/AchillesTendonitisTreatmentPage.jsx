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

const conservativeTreatments = [
  {
    title: "Resting",
    text: "The first step in reducing pain is to decrease the activities that aggravate one’s symptoms. Switching to low-impact activities until the acute inflammatory phase has passed will put less stress on the Achilles tendon."
  },
  {
    title: "Cross-Training Activities",
    text: "Activities such as biking, elliptical exercise, and swimming are low-impact options to help you maintain being active."
  },
  {
    title: "Icing",
    text: "This can be done up to twenty-minute intervals throughout the day as necessary to reduce inflammation and discomfort."
  },
  {
    title: "Stretching & Strengthening",
    text: "Stretching exercises and strengthening exercises with eccentric contractions of the Achilles tendon."
  },
  {
    title: "Supportive Shoes & Heel Lifts",
    text: "Properly cushioned, supportive footwear and heel lifts help reduce strain on the affected tendon."
  },
  {
    title: "Custom-Made Orthotic Devices",
    text: "Custom orthotics made at Florida Foot Institute, Regenerative Foot and Ankle Medicine using a state-of-the-art laser scanner."
  },
  {
    title: "NSAIDs",
    text: "Non-steroidal anti-inflammatory drugs such as ibuprofen and naproxen to reduce pain and swelling."
  },
  {
    title: "Physical Therapy",
    text: "Both passive and active physical therapy modalities including the Graston Technique will be administered to the Achilles tendon to effectively treat Achilles Tendonitis."
  }
];

const advancedOptions = [
  {
    title: "EPAT (Shockwave Therapy)",
    text: "Extracorporeal Pulse Activation Technology stimulates healing and helps reduce chronic inflammation without surgery."
  },
  {
    title: "Regenerative Medicine",
    text: "Targeted regenerative medicine injections designed to support tissue recovery and accelerate tendon healing."
  },
  {
    title: "Minimally Invasive Tendon Repair (Tenex)",
    text: "A minimally invasive procedure targeting damaged tendon tissue to relieve pain while protecting healthy surrounding tendon."
  }
];

const faqItems = [
  {
    question:
      "What are the early signs of Achilles tendonitis that I should look out for?",
    answer:
      "Early signs of Achilles tendonitis include a mild ache in the back of the leg or above the heel after running or other sports activities. You may also experience tenderness or stiffness, especially in the morning, which typically improves with mild activity."
  },
  {
    question: "Can changing my footwear help prevent Achilles tendonitis?",
    answer:
      "Yes, wearing shoes that provide adequate support and cushioning can help prevent Achilles tendonitis. Avoiding high heels and wearing shoes with proper arch support can reduce strain on the Achilles tendon."
  },
  {
    question:
      "How does physical therapy help in the treatment of Achilles tendonitis?",
    answer:
      "Physical therapy can help by strengthening the muscles around the Achilles tendon, improving flexibility, and reducing strain on the tendon. Therapists may use techniques such as eccentric exercises, massage, and ultrasound therapy to promote healing."
  },
  {
    question: "Is it safe to continue exercising with Achilles tendonitis?",
    answer:
      "It depends on the severity of your condition. Low-impact exercises like swimming or cycling are generally safe and can help maintain fitness without putting too much strain on the tendon. However, high-impact activities should be avoided until you have recovered."
  },
  {
    question:
      "What lifestyle changes can aid in the recovery from Achilles tendonitis?",
    answer:
      "Lifestyle changes that can aid in recovery include maintaining a healthy weight to reduce stress on the tendon, incorporating regular stretching and strengthening exercises into your routine, and ensuring adequate rest periods between intense physical activities to allow the tendon to heal."
  }
];

const sectionNavItems = [
  { id: "achilles-overview", label: "Overview" },
  { id: "achilles-about", label: "What Is It" },
  { id: "achilles-symptoms", label: "Symptoms" },
  { id: "achilles-benefits", label: "Benefits" },
  { id: "achilles-candidates", label: "Candidates" },
  { id: "achilles-treatment", label: "Treatment" },
  { id: "achilles-recovery", label: "Results & Recovery" },
  { id: "achilles-risks", label: "Risks" },
  { id: "achilles-advanced", label: "Failed Conservative Care" },
  { id: "consultation", label: "Consultation" },
  { id: "achilles-faq", label: "FAQs" },
  { id: "achilles-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function AchillesTendonitisTreatmentPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("achilles-overview");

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
          aria-label="Achilles tendonitis treatment page sections"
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

      <section className="service-hero" id="achilles-overview">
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

            <h1 className="capitalize-text">Achilles Tendonitis Treatment</h1>

            <p>
              Comprehensive conservative care and advanced minimally invasive
              therapies at Florida Foot Institute, Regenerative Foot and Ankle Medicine to relieve tendon pain and restore
              pain-free mobility.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS ACHILLES TENDONITIS?
      ===================================================== */}

      <section className="intro-section" id="achilles-about">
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

            <h2 className="capitalize-text">What is Achilles Tendonitis?</h2>

            <p>
              Achilles tendonitis is inflammation along the Achilles tendon. The
              Achilles tendon is the largest tendon in the body and is therefore
              susceptible to overuse injuries from running and jumping type
              exercises. It is responsible for plantarflexion of the ankle
              (causing the front of the foot to lower and lift the heel off the
              ground).
            </p>

            <a href="#achilles-treatment" className="text-link">
              Explore Treatment Options
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          SYMPTOMS ADDRESSED (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="achilles-symptoms">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist evaluating Achilles tendonitis"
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

          <h2 className="capitalize-text">Symptoms Addressed</h2>

          <p>
            Achilles tendonitis primarily manifests as pain and stiffness along
            the Achilles tendon, which is the band of tissue that connects the
            calf muscles to the heel bone. This pain often intensifies after
            periods of activity, particularly those involving running or jumping.
            Patients may also experience swelling around the back of the heel,
            thickening of the tendon itself, and a noticeable decrease in ankle
            range of motion, making everyday activities like walking or climbing
            stairs increasingly difficult.
          </p>

          <p>
            In more severe cases, symptoms can include sharp or burning pain
            that worsens with activity, persistent discomfort even during rest,
            tightness or weakness in the calf muscles, and tenderness or warmth
            over the tendon area—particularly in the morning or after long
            periods of inactivity. Addressing your symptoms promptly can help
            prevent further tendon damage and ensure a quicker return to
            pain-free mobility.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          BENEFITS (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="achilles-benefits">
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
            Achilles Tendonitis Treatment Benefits
          </h2>

          <p>
            Treating Achilles tendonitis at Florida Foot Institute, Regenerative Foot and Ankle Medicine offers numerous
            benefits, primarily aimed at alleviating pain and restoring full
            functionality to the affected tendon. Through personalized treatment
            plans tailored to individual needs and the severity of the
            condition, patients receive targeted care that addresses immediate
            symptoms while helping prevent recurrence by focusing on underlying
            causes.
          </p>

          <p>
            In addition to pain relief, treatment enhances mobility and overall
            foot health. Employing advanced diagnostic tools and cutting-edge
            methods—from conservative physical therapy and orthotic support to
            Shockwave Therapy and regenerative medicine—patients benefit from a
            comprehensive, holistic approach that promotes long-term tendon
            health and faster recovery.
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
            alt="Restoring pain-free mobility after Achilles tendonitis treatment"
          />
        </motion.div>
      </section>

      {/* =====================================================
          CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="achilles-candidates"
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
            Achilles Tendonitis Treatment Candidates
          </h2>

          <p>
            A good candidate for Achilles tendonitis treatment at Gotham
            Footcare includes individuals experiencing persistent pain,
            swelling, or stiffness along the Achilles tendon, particularly if
            these symptoms have not improved with initial conservative measures
            such as rest, icing, or over-the-counter pain medications.
          </p>

          <p>
            Ideal candidates are those actively seeking a comprehensive,
            personalized treatment plan to alleviate their symptoms and prevent
            recurrence—including individuals participating in repetitive-stress
            activities like running or jumping, and those who have not
            responded well to previous treatments.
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
            alt="Consultation for Achilles tendonitis treatment"
          />
        </motion.div>
      </section>

      {/* =====================================================
          CONSERVATIVE TREATMENT (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="achilles-treatment">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">TREATMENT</span>

            <h2 className="capitalize-text">
              What is the treatment for Achilles Tendonitis?
            </h2>

            <p>
              Most cases of Achilles Tendonitis can be treated conservatively
              with nonsurgical treatments, although it may take several months
              for symptoms to completely subside. This involves a number of
              modalities including:
            </p>
          </motion.div>

          <div className="options-grid">
            {conservativeTreatments.map((item, index) => (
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
          RESULTS & RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="achilles-recovery">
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
            alt="Recovery from Achilles tendonitis"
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
            Achilles Tendonitis Treatment Results and Recovery
          </h2>

          <p>
            The time it takes to see results from Achilles tendonitis treatment
            can vary depending on the severity of the condition and the type of
            treatment received. For most patients undergoing conservative
            treatments—such as rest, physical therapy, and anti-inflammatory
            medications—noticeable improvement can begin within a few weeks,
            though complete resolution often requires several months of
            consistent care.
          </p>

          <p>
            For those opting for advanced treatments like Shockwave Therapy,
            Tenex, or regenerative medicine injections, results may be observed
            more quickly, often within a few weeks to a couple of months. These
            minimally invasive procedures are designed to accelerate healing and
            reduce inflammation more efficiently than traditional methods.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          RISKS BANNER (RESULTS SECTION)
      ===================================================== */}

      <section className="results-section" id="achilles-risks">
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
            <span className="eyebrow">SAFETY &amp; RISKS</span>

            <h2 className="capitalize-text">
              Risks of Achilles Tendonitis Treatment
            </h2>

            <p>
              Conservative treatments, while generally safe, may include side
              effects from NSAIDs such as stomach upset, ulcers, or kidney
              problems, and improperly performed physical therapy can
              exacerbate symptoms.
            </p>

            <p>
              For minimally invasive treatments like Shockwave Therapy, Tenex,
              or regenerative medicine injections, risks are relatively low but
              can include localized pain, swelling, or bruising at the treatment
              site, and rarely allergic reaction or infection. Surgical
              interventions carry risks typical of any surgery, such as
              infection, nerve damage, or anesthesia complications. Always
              discuss potential risks with your physician.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          IF CONSERVATIVE TREATMENT FAILS (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="achilles-advanced">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">FAILED CONSERVATIVE TREATMENT</span>

            <h2 className="capitalize-text">
              What happens if conservative treatment fails?
            </h2>

            <p>
              Florida Foot Institute, Regenerative Foot and Ankle Medicine prides itself on offering the latest minimally
              invasive surgical and non-surgical treatments. Three of the most
              effective techniques include Shockwave Therapy (EPAT®), Tenex, and
              Regenerative Medicine injections.
            </p>
          </motion.div>

          <div className="diagnosis-grid">
            {advancedOptions.map((item) => (
              <div key={item.title}>
                <h3 className="capitalize-text">{item.title}</h3>
                <p>{item.text}</p>
              </div>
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
            Florida Foot Institute, Regenerative Foot and Ankle Medicine · FLORIDA, NYC
          </span>

          <h2 className="capitalize-text">
            Schedule an Achilles Tendonitis Consultation
          </h2>

          <p>
            Visit our Midtown or Florida offices for a personalized
            evaluation and comprehensive treatment plan.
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

      <section className="faq-section" id="achilles-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">ACHILLES TENDONITIS TREATMENT FAQ</span>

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

      {/* <section className="locations-section" id="achilles-locations">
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
