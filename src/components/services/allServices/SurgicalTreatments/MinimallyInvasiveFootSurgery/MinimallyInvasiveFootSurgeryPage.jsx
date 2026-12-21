import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Plus,
  MapPin
} from "lucide-react";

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

const proceduresOffered = [
  {
    title: "Minimally Invasive Bunion Surgery",
    text: "A bunion, also called hallux valgus, forms when the bones around the big-toe joint move out of alignment, creating a prominent bump along the inside of the foot. In minimally invasive bunion surgery, the surgeon makes very small cuts and uses special tools along with real-time X-ray guidance (fluoroscopy) to move the bone back into place and secure it if needed. This method opens less skin and tissue than traditional surgery.",
    link: "/minimally-invasive-bunion-surgery",
    linkLabel: "Minimally Invasive Bunion Surgery page"
  },
  {
    title: "Minimally Invasive Hammertoe Surgery",
    text: "A hammertoe develops when one of the smaller toes becomes bent at the middle joint, rubbing against the shoe and causing pain or recurring corns. Minimally invasive hammertoe surgery can loosen a tight tendon, reshape a small part of the bone, or fix the position of the toe joint through a tiny cut to straighten the toe and ease pain without unnecessary disruption.",
    link: "/hammertoe-surgery",
    linkLabel: "Hammertoe Surgery page"
  },
  {
    title: "Minimally Invasive Tendon Repair",
    text: "Chronic tendon pain can persist even after rest, physical therapy, and orthotics when damaged or thickened scar tissue keeps the area inflamed. At Florida Foot Institute, Regenerative Foot and Ankle Medicine, ultrasound imaging locates the damaged tissue precisely, and a special tool enters through a small cut to break up and remove the problem tissue while protecting healthy tendon. This helps with chronic Achilles tendinitis, posterior tibial tendonitis, and plantar fasciitis.",
    link: "/minimally-invasive-tendon-repair",
    linkLabel: "Minimally Invasive Tendon Repair page"
  },
  {
    title: "Cryosurgery for Morton’s Neuroma",
    text: "Morton’s neuroma causes burning pain, tingling, numbness, or the feeling of something stuck beneath the ball of the foot when a nerve is compressed between the metatarsal bones. Cryosurgery uses a thin probe inserted through a small cut to deliver controlled cold directly to the painful nerve tissue, lowering its ability to send pain signals without removing the nerve.",
    link: "/cryosurgery",
    linkLabel: "Cryosurgery for Morton’s Neuroma page"
  }
];

const benefitItems = [
  [
    "01",
    "Smaller Incisions",
    "Smaller incisions and less visible scarring compared to traditional open procedures."
  ],
  [
    "02",
    "Less Tissue Trauma",
    "Less trauma to surrounding soft tissue while targeting the exact problem area."
  ],
  [
    "03",
    "Reduced Swelling",
    "Reduced postoperative swelling for some minimally invasive procedures."
  ],
  [
    "04",
    "Less Pain During Recovery",
    "Designed to minimize discomfort as the treated area heals."
  ],
  [
    "05",
    "Lower Wound Risk",
    "Lower risk of certain wound-healing complications."
  ],
  [
    "06",
    "Outpatient Treatment",
    "Performed on an outpatient basis so you can return home the same day."
  ],
  [
    "07",
    "Earlier Weight-Bearing",
    "Earlier protected weight-bearing after selected procedures."
  ],
  [
    "08",
    "Quicker Return",
    "A quicker return to shoes, work, or normal activities depending on the procedure."
  ],
  [
    "09",
    "Functional & Cosmetic Care",
    "Functional improvement with attention to the cosmetic result."
  ]
];

const riskItems = [
  "Infection",
  "Bleeding or bruising",
  "Swelling",
  "Nerve irritation or injury",
  "Damage to nearby soft tissue",
  "Delayed wound or bone healing",
  "Hardware irritation",
  "Joint stiffness",
  "Persistent symptoms",
  "Under-correction or overcorrection",
  "Recurrence",
  "Need for additional surgery"
];

const faqItems = [
  {
    question: "Does minimally invasive mean non-surgical?",
    answer:
      "No. These are surgical procedures performed through smaller access points. The treated bone, tendon, toe, or nerve still requires appropriate healing and aftercare."
  },
  {
    question:
      "Is minimally invasive surgery always better than traditional surgery?",
    answer:
      "No single approach is right for every patient. Minimally invasive techniques can reduce tissue disruption in selected cases, while traditional open surgery may provide better access for a severe or complex condition."
  },
  {
    question: "What type of anesthesia is used?",
    answer:
      "Local anesthesia may be sufficient for certain tendon or nerve procedures. Bone and toe correction may require regional anesthesia with monitored sedation. Your provider will recommend the most appropriate option."
  },
  {
    question: "Can I walk immediately after surgery?",
    answer:
      "Some patients can bear protected weight soon after treatment. Others must limit weight-bearing while bone or soft tissue heals. Instructions depend on the procedure performed."
  },
  {
    question: "Will I have a scar?",
    answer:
      "Every incision can leave a scar, but minimally invasive procedures generally produce smaller scars than open surgery. The final appearance depends on the procedure and how your skin heals."
  },
  {
    question: "Is minimally invasive foot surgery covered by insurance?",
    answer:
      "Coverage depends on the diagnosis, medical necessity, procedure, and insurance plan. Confirm your benefits and potential out-of-pocket responsibility with your insurance carrier."
  }
];

const sectionNavItems = [
  { id: "mifs-overview", label: "Overview" },
  { id: "mifs-about", label: "What Is It" },
  { id: "mifs-procedures", label: "Procedures We Offer" },
  { id: "mifs-how-it-works", label: "How Does It Work?" },
  { id: "mifs-benefits", label: "Benefits" },
  { id: "mifs-comparison", label: "vs. Open Surgery" },
  { id: "mifs-candidates", label: "Candidates" },
  { id: "mifs-recovery", label: "Recovery" },
  { id: "mifs-risks", label: "Risks" },
  { id: "mifs-why-gotham", label: "Why Gotham" },
  { id: "consultation", label: "Consultation" },
  { id: "mifs-faq", label: "FAQs" },
  { id: "mifs-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function MinimallyInvasiveFootSurgeryPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("mifs-overview");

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
          aria-label="Minimally invasive foot surgery page sections"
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

      <section className="service-hero" id="mifs-overview">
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

            <h1 className="capitalize-text">
              Minimally Invasive Foot Surgery
            </h1>

            <p>
              Smaller incisions, focused care. At Florida Foot Institute, Regenerative Foot and Ankle Medicine, we use
              specialized tools and advanced imaging to treat certain bone, toe,
              tendon, and nerve issues while protecting nearby tissue.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS IT?
      ===================================================== */}

      <section className="intro-section" id="mifs-about">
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
            <span className="eyebrow">
              MINIMALLY INVASIVE FOOT SURGERY AT Florida Foot Institute, Regenerative Foot and Ankle Medicine
            </span>

            <h2 className="capitalize-text">
              What Is Minimally Invasive Foot Surgery?
            </h2>

            <p>
              Foot surgery can disrupt your daily life, especially if you spend
              a lot of time walking or standing for long periods. Minimally
              invasive surgery is a method, not just one type of operation. The
              surgeon makes one or more small cuts instead of the larger ones
              used in traditional open surgery, using X-ray or ultrasound
              imaging to guide the tools and ensure the treatment is done
              correctly.
            </p>

            <p>
              With minimally invasive techniques, doctors can reshape or move
              bones, straighten bent toes, remove damaged tendon tissue, or treat
              irritated nerves. Some procedures may need screws or other
              devices, while others don’t require any hardware or stitches. Even
              though the cuts are smaller, this is still surgery, so the treated
              area needs time and care to heal.
            </p>

            <a href="#mifs-procedures" className="text-link">
              Explore Procedures We Offer
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          PROCEDURES WE OFFER (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="mifs-procedures">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">PROCEDURES WE OFFER</span>

            <h2 className="capitalize-text">
              What Minimally Invasive Procedures Does Florida Foot Institute, Regenerative Foot and Ankle Medicine Offer?
            </h2>

            <p>
              At Florida Foot Institute, Regenerative Foot and Ankle Medicine, we provide four types of minimally invasive
              treatments. Each one targets a different cause of foot or ankle
              pain, so we make sure to diagnose the problem carefully before
              recommending a procedure.
            </p>
          </motion.div>

          <div className="options-grid">
            {proceduresOffered.map((item, index) => (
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

                <a href={item.link} className="text-link">
                  {item.linkLabel}
                  <ArrowRight size={16} />
                </a>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          HOW DOES IT WORK? (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="mifs-how-it-works">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">HOW DOES IT WORK?</span>

            <h2 className="capitalize-text">
              How Does Minimally Invasive Foot Surgery Work?
            </h2>
          </motion.div>

          <div className="diagnosis-grid">
            <div>
              <h3 className="capitalize-text">01. Evaluation &amp; Imaging</h3>
              <p>
                Treatment starts with a physical exam and a review of your
                symptoms, medical history, activity level, and past treatments.
                Your doctor might use weight-bearing X-rays to look at foot
                problems, ultrasound to check a tendon or nerve, or occasionally
                an MRI for a closer look at soft tissue.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">02. Guided Outpatient Care</h3>
              <p>
                If a minimally invasive procedure is right for you, the surgeon
                makes one or more small openings and uses imaging to guide the
                tools. Depending on the procedure, you may get local, regional,
                or monitored anesthesia. These treatments are done on an
                outpatient basis, so you can go home the same day.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">03. Dressing &amp; Support</h3>
              <p>
                After surgery, the area is covered with a dressing. If you have
                bunion or hammertoe correction, you might need to wear a
                surgical shoe or boot. Tendon repair and cryosurgery usually
                need less support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          BENEFITS GRID
      ===================================================== */}

      <section className="benefits-section" id="mifs-benefits">
        <div className="service-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">POTENTIAL BENEFITS</span>

            <h2 className="capitalize-text">
              What Are the Benefits of Minimally Invasive Surgery?
            </h2>

            <p>
              These benefits depend on the type of treatment. For example,
              recovery after cryosurgery is different from recovery after
              minimally invasive bunion surgery, where bone is repositioned.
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
          VS. TRADITIONAL OPEN SURGERY (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="mifs-comparison">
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
          <span className="eyebrow">SURGICAL COMPARISON</span>

          <h2 className="capitalize-text">
            Minimally Invasive vs. Traditional Open Surgery
          </h2>

          <p>
            Traditional open surgery uses a larger incision so the surgeon can
            see the full operating area directly. That additional access may be
            necessary for a severe deformity, extensive damage, substantial
            arthritis, or a condition involving several structures.
          </p>

          <p>
            Minimally invasive foot surgery uses imaging, the surgeon’s skill,
            and special tools for small incisions. This method can mean less
            trauma, swelling, and scarring for the right patient. Still, the
            smallest cut is not always the best or safest option. Getting a full
            and stable correction matters more than the size of the incision.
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
            alt="Minimally invasive vs traditional foot surgery"
          />
        </motion.div>
      </section>

      {/* =====================================================
          CANDIDATES (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="mifs-candidates"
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
            Am I a Candidate for a Minimally Invasive Procedure?
          </h2>

          <p>
            To be a good candidate for minimally invasive foot surgery Florida
            patients usually have a condition that fits one of Florida Foot Institute, Regenerative Foot and Ankle Medicine’s
            minimally invasive treatments and haven’t found enough relief with
            other treatments. Surgery could be the right choice if your symptoms
            make it hard to walk, wear shoes, exercise, or work.
          </p>

          <p>
            Your body structure, blood flow, tissue health, overall health, and
            ability to follow aftercare instructions all play a role in your
            treatment plan. If you have an active infection, an uncontrolled
            medical issue, slow healing, or a severe deformity, some techniques
            may not be right for you. Minimally invasive surgery isn’t the
            answer for every foot problem, and sometimes traditional surgery is
            a better option.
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
            alt="Patient consultation at Florida Foot Institute, Regenerative Foot and Ankle Medicine"
          />
        </motion.div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="mifs-recovery">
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
            alt="Recovery from minimally invasive foot surgery"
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

          <h2 className="capitalize-text">What Is Recovery Like?</h2>

          <p>
            How our Florida minimally invasive foot surgery patients recover
            depends on which tissue was treated. Having smaller incisions does
            not mean everyone heals at the same speed. We also factor in your
            daily routine—such as a desk job vs. standing all day, or a short
            walk vs. subway commutes—when planning your recovery.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>
                Bunion or Hammertoe Surgery: Special shoe or boot while bones
                and joints heal; swelling may last after the incision closes.
              </span>
            </div>
            <div>
              <strong>02</strong>
              <span>
                Tendon Repair: May walk soon after, but avoid excess strain;
                physical therapy or home exercises rebuild strength.
              </span>
            </div>
            <div>
              <strong>03</strong>
              <span>
                Cryosurgery: Often a shorter recovery with no bone moved or
                hardware; most patients bear weight and return to work quickly.
              </span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RISKS (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="mifs-risks">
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
          <span className="eyebrow">SURGICAL RISKS</span>

          <h2 className="capitalize-text">What Are the Risks?</h2>

          <p>
            Minimally invasive foot surgery has many potential benefits, but the
            usual surgical risks still apply. Small incisions make it harder to
            see the area directly, which is why experience and careful imaging
            are important for lowering risks.
          </p>
        </motion.div>

        <div className="symptom-grid">
          {riskItems.map((item, index) => (
            <motion.div
              key={item}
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
                delay: (index % 3) * 0.05
              }}
            >
              <span className="symptom-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="capitalize-text">{item}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE Florida Foot Institute, Regenerative Foot and Ankle Medicine? (RESULTS BANNER)
      ===================================================== */}

      <section className="results-section" id="mifs-why-gotham">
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
            <span className="eyebrow">WHY CHOOSE Florida Foot Institute, Regenerative Foot and Ankle Medicine?</span>

            <h2 className="capitalize-text">
              Focused Evaluation, Real-Life Care
            </h2>

            <p>
              At Florida Foot Institute, Regenerative Foot and Ankle Medicine, we provide several minimally invasive
              procedures, all focused on foot and ankle care. Before
              recommending any treatment, we find out if your pain is caused by
              bone alignment, a bent toe, damaged tendon tissue, or an irritated
              nerve using physical exams, weight-bearing X-rays, ultrasound, and
              other imaging as needed.
            </p>

            <p>
              We always consider non-surgical options first, and only recommend
              surgery if it will truly help. With offices in Midtown and
              Florida and an outpatient surgery center Downtown, we
              handle your evaluation, procedure, and follow-up care right here
              in New York City.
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
            You don’t always need a big operation for ongoing foot pain. Book a
            consultation at Florida Foot Institute, Regenerative Foot and Ankle Medicine to see if minimally invasive bunion
            surgery, hammertoe correction, tendon repair, or cryosurgery could
            be right for you.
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

      <section className="faq-section" id="mifs-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">
              MINIMALLY INVASIVE FOOT SURGERY FAQ
            </span>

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

      {/* <section className="locations-section" id="mifs-locations">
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
