import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Plus,
  MapPin
} from "lucide-react";

import "./CosmeticFootTreatmentsPage.css";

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

const treatmentTypes = [
  {
    title: "Aesthetic Bunion Surgery",
    text: "This surgery involves the removal of a bunion on your foot, usually around the big toe. Because this is such a visible condition, it can instantly make a difference in how you view your foot. In addition, it can allow you to wear certain shoes without pain by removing the pressure point the bunion caused."
  },
  {
    title: "Aesthetic Hammertoe Surgery",
    text: "This procedure is meant to correct deformities in toes 2 through 5 that make your toes curl and look like a hammer due to a bend in one or both joints. While hammertoe surgery is typically done to alleviate pain, aesthetically, this procedure will improve the appearance of your foot as a whole."
  },
  {
    title: "Cinderella Foot Surgery / Foot Narrowing Surgery",
    text: "As this name implies, this surgery is all about making your foot smaller. It can remove bunions and reshape the bone on your big toe to point inwards, reducing your overall foot size. This allows you to wear certain brands more easily which are noted for always having a narrow fit."
  },
  {
    title: "Fillers for Feet",
    text: "Injections of dermal fillers including Juvederm, Restylane, Sculptra, and Leneva may be used to increase the padding on the ball of your foot to reduce pressure and pain associated with fat pad atrophy, painful calluses, and metatarsalgia. This is especially helpful if you wear high heels often and experience pain in the ball of your foot."
  },
  {
    title: "Lump & Bump Removals",
    text: "If there are lumps or bumps on your foot made of soft-tissue masses (not bone), then this surgery is designed to remove them. This can alleviate pain and restore a natural-looking foot without any uncomfortable growths on it."
  },
  {
    title: "Nail Restoration",
    text: "Nail restoration involves restoring unsightly nails using a polymer resin to create a durable, yet flexible artificial nail. Your nails are first cut and reshaped before the resin is applied and they are then sculpted to match your other toenails giving you a natural and aesthetic appearance to your nails."
  },
  {
    title: "Tailor’s Bunion Surgery",
    text: "This surgery involves removing a Tailor’s bunion, which is a bony bump at the base of your little toe on the outside of your foot. It can stick out and make wearing certain shoe styles uncomfortable and can be fairly noticeable if you are barefoot."
  },
  {
    title: "Toe Lengthening",
    text: "Just as the name suggests, toe lengthening surgery involves adding length to a short metatarsal bone. This can help correct uneven toes."
  },
  {
    title: "Toe Shortening Surgery",
    text: "As the name says, toe shortening surgery works to shorten your toe by removing the affected joint. This can be helpful if you have toes that stick out past each other or your big toe, making them susceptible to blisters or calluses, and bruising or deformities of your nails, causing issues with wearing certain shoes."
  },
  {
    title: "Toe Straightening / Crooked Toes",
    text: "Toe straightening surgery involves realigning the phalangeal bones of your toes into a more straight position. This can alleviate issues with shoes or simply the visual aspects of bent and crooked toes."
  },
  {
    title: "Webbed Toe Surgery / Joined Toes",
    text: "This surgery involves separating toes that are fused through skin and tissue (and occasionally bone). While webbed toes do not usually affect the foot’s mobility, it is a noticeable deformity in the feet."
  }
];

const faqItems = [
  {
    question: "Do I need cosmetic foot treatments?",
    answer:
      "No. Cosmetic foot treatments are performed primarily to address aesthetic reasons, not health concerns."
  },
  {
    question: "Are cosmetic foot treatments painful?",
    answer:
      "This depends on the treatment you have. Surgeries can involve mild to moderate pain as you heal and undergo physical therapy. You can usually manage this with over-the-counter painkillers, but make sure to ask your doctor any questions you may have."
  },
  {
    question: "How much do cosmetic foot treatments cost?",
    answer:
      "Most private health insurance companies will cover some or all of the cost. If you do not have health insurance, you can inquire about financing options during your consultation."
  }
];

const sectionNavItems = [
  { id: "cosmetic-overview", label: "Overview" },
  { id: "cosmetic-about", label: "About" },
  { id: "cosmetic-benefits", label: "Benefits" },
  { id: "cosmetic-candidates", label: "Ideal Candidates" },
  { id: "cosmetic-types", label: "Types" },
  { id: "cosmetic-recovery", label: "Recovery" },
  { id: "cosmetic-results", label: "Results" },
  { id: "consultation", label: "Consultation" },
  { id: "cosmetic-faq", label: "FAQs" },
  { id: "cosmetic-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function CosmeticFootTreatmentsPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("cosmetic-overview");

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

    const nav = document.querySelector(".cosmetic-section-nav");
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
    <main className="cosmetic-page">
      {/* SECTION NAVIGATION */}
      <div className="cosmetic-section-nav">
        <nav
          className="cosmetic-section-nav-inner"
          aria-label="Cosmetic foot treatments page sections"
          ref={sectionNavRef}
        >
          {sectionNavItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-section-id={item.id}
              className={`cosmetic-section-nav-link ${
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

      <section className="cosmetic-hero" id="cosmetic-overview">
        <div
          className="cosmetic-hero-bg"
          style={{
            backgroundImage: `url(${IMAGES.hero})`
          }}
        />

        <div className="cosmetic-hero-overlay" />

        <div className="cosmetic-container">
          <motion.div
            className="cosmetic-hero-content"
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

            <h1 className="capitalize-text">Cosmetic Foot Treatments</h1>

            <p>
              Treatments, procedures, and surgeries designed to correct
              aesthetic issues in conjunction with medical conditions—helping
              you feel confident in every step.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT ARE COSMETIC FOOT TREATMENTS?
      ===================================================== */}

      <section className="intro-section" id="cosmetic-about">
        <div className="cosmetic-container">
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
            <span className="eyebrow">UNDERSTANDING COSMETIC FOOT CARE</span>

            <h2 className="capitalize-text">
              What are Cosmetic Foot Treatments?
            </h2>

            <p>
              You may find that you are unhappy and embarrassed by the way your
              feet look. This may cause you to avoid certain situations, such as
              going to the beach or even wearing your favorite pair of shoes.
            </p>

            <p>
              Cosmetic foot treatments include an array of treatments,
              procedures, and surgeries that are done to correct aesthetic
              issues in conjunction with medical conditions. It can include
              reshaping painful feet, adding fillers, or fixing a host of other
              visible problems that may be affecting how you feel physically and
              your self-esteem.
            </p>

            <a href="#cosmetic-types" className="text-link">
              Explore Treatment Types
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="cosmetic-benefits">
        <div className="split-image">
          <motion.img
            src={IMAGES.walking}
            alt="Confident barefoot and sandal lifestyle"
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
            Benefits of Cosmetic Foot Treatments
          </h2>

          <p>
            Cosmetic foot treatments allow you to get to know and love your
            feet. They offer you the opportunity to correct an unsightly visible
            defect so you’re no longer ashamed to go out in public.
          </p>

          <p>
            Sandals, beaches, and barefoot date nights will become a normal part
            of your life without any stress from worrying about your feet being
            seen—because you’ll want to show them off.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Correct visible aesthetic defects
            </li>
            <li>
              <span />
              Boost comfort and self-esteem
            </li>
            <li>
              <span />
              Wear sandals and open-toed shoes stress-free
            </li>
            <li>
              <span />
              Enjoy beaches and barefoot moments with confidence
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          IDEAL CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="cosmetic-candidates"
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
            Am I a Candidate for Cosmetic Foot Treatments?
          </h2>

          <p>
            Because there are various types of treatments, you will need to
            contact Florida Foot Institute, Regenerative Foot and Ankle Medicine in New York City to schedule a consultation.
            This allows a medical professional to examine your foot, review your
            medical history, and discuss what you would like done to verify your
            eligibility. Call or email today.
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
          TYPES OF COSMETIC FOOT TREATMENTS & PROCEDURES
      ===================================================== */}

      <section className="options-section" id="cosmetic-types">
        <div className="cosmetic-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">TREATMENTS &amp; PROCEDURES</span>

            <h2 className="capitalize-text">
              Types of Cosmetic Foot Treatments &amp; Procedures
            </h2>

            <p>
              There are numerous cosmetic foot treatments available, which can
              treat a host of issues. Here’s a list of what Florida Foot Institute, Regenerative Foot and Ankle Medicine can
              offer.
            </p>
          </motion.div>

          <div className="options-grid">
            {treatmentTypes.map((item, index) => (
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
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="cosmetic-recovery">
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
            alt="Recovery from cosmetic foot treatments"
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
            Recovery from Cosmetic Foot Treatments
          </h2>

          <p>
            Recovery times vary greatly between noninvasive treatments,
            minimally invasive procedures, and specific surgeries.
          </p>

          <p>
            In all cases, you will likely need to take time off of work to allow
            your foot (feet) time to heal. This usually involves keeping your
            foot elevated and your weight off of it as much as possible.
            Depending on what procedure you have received, you may have a
            dressing or a cast. You may also need to use crutches. In any case,
            it’s important to make sure you have assistance when needed to speed
            up your healing.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>Time off work to allow proper healing</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Keep your foot elevated and minimize weight-bearing</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Possible dressing, cast, or crutches as needed</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Arrange assistance to support a smooth recovery</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS (BANNER SECTION)
      ===================================================== */}

      <section className="results-section" id="cosmetic-results">
        <div
          className="results-bg"
          style={{
            backgroundImage: `url(${IMAGES.procedure})`
          }}
        />

        <div className="results-overlay" />

        <div className="cosmetic-container">
          <motion.div
            className="results-content"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">EXPECTED OUTCOMES</span>

            <h2 className="capitalize-text">
              Results from Cosmetic Foot Surgeries
            </h2>

            <p>
              Once you have fully recovered, your foot (feet) should now
              resemble the shape you would like. Due to swelling, results can
              take several months to become fully visible, although you will
              notice an immediate difference after surgery or a procedure such
              as filler injections.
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
            YOUR CONSULTATION IN NEW YORK CITY
          </span>

          <h2 className="capitalize-text">
            Your Consultation for Cosmetic Foot Surgery
          </h2>

          <p>
            Whether you have a visible deformity you wish to correct, or you are
            simply interested in reshaping your feet, at Florida Foot Institute, Regenerative Foot and Ankle Medicine in New
            York City cosmetic foot treatments may provide the solution you’re
            looking for. To find out more about specific cosmetic foot
            treatments that may be right for you, call or email Florida Foot Institute, Regenerative Foot and Ankle Medicine
            and set up your consultation today.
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

      <section className="faq-section" id="cosmetic-faq">
        <div className="cosmetic-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">COSMETIC FOOT TREATMENTS FAQ</span>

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

      {/* <section className="locations-section" id="cosmetic-locations">
        <div className="cosmetic-container">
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
