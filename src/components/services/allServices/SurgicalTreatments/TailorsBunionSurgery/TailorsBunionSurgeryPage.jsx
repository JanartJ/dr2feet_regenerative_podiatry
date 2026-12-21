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
  "Redness or swelling over the bony prominence",
  "Pain or tenderness at the base of the little toe",
  "A corn or callus where the shoe rubs",
  "Trouble finding comfortable shoes",
  "Discomfort during walking, exercise, or prolonged standing",
  "The little toe turning toward or beneath the fourth toe"
];

const surgicalApproaches = [
  {
    title: "Removing the Prominent Bone",
    text: "For a mild deformity, the surgeon may be able to smooth or remove the prominent portion of bone. This works best when the bump is localized and the fifth metatarsal does not require much realignment."
  },
  {
    title: "Repositioning the Fifth Metatarsal",
    text: "Moderate cases or a more significant deformity often require an osteotomy—a controlled cut in the fifth metatarsal bone. The surgeon shifts the bone toward its correct position and secures it with a screw, pin, plate, or steel wire while it heals. Fixing the root cause gives your foot a more stable result than just shaving the bump if the whole metatarsal is out of place."
  },
  {
    title: "Correcting the Little-Toe Joint",
    text: "Inflamed tissue around the toe joint may be removed during surgery. The surgeon can also adjust the joint capsule and nearby soft tissues to bring the little toe into a more natural position."
  },
  {
    title: "Minimally Invasive Surgical Options",
    text: "Some tailor’s bunions can be corrected through smaller incisions with minimally invasive foot surgery. Using specialized instruments and real-time X-ray guidance, the surgeon reshapes or repositions the bone with less disruption to surrounding tissue, depending on your anatomy, bone quality, and deformity severity."
  }
];

const riskItems = [
  "Infection",
  "Nerve irritation or numbness",
  "Joint stiffness",
  "Delayed wound or bone healing",
  "Hardware irritation",
  "Persistent pain or swelling",
  "Under-correction or overcorrection",
  "Recurrence of the deformity",
  "Need for another procedure"
];

const faqItems = [
  {
    question: "Can a tailor’s bunion go away on its own?",
    answer:
      "The irritation may calm down when you change shoes or reduce activity, but the underlying bone structure will remain. Surgery is the only treatment that can permanently realign the fifth metatarsal or remove the bony prominence."
  },
  {
    question: "Can I walk after tailor’s bunion surgery?",
    answer:
      "Many patients can walk with protection from a surgical shoe or boot. Your surgeon will let you know how much weight you can place on the foot based on the procedure performed."
  },
  {
    question: "How long does recovery take?",
    answer:
      "The bone usually needs about six to eight weeks to heal. Returning to regular shoes, high-impact exercise, and unrestricted activity may take longer."
  },
  {
    question: "Will I need a screw in my foot?",
    answer:
      "A screw or another type of fixation may be needed if the fifth metatarsal is repositioned. Hardware can often stay in place once the bone has healed unless it becomes uncomfortable."
  },
  {
    question: "Will surgery allow me to wear high heels again?",
    answer:
      "Most patients can return to dress shoes after recovery, but high heels and pointed-toe styles still place pressure on the forefoot. We recommend easing back into them and paying attention to how your foot responds."
  },
  {
    question: "Can a tailor’s bunion come back?",
    answer:
      "Recurrence is possible. Choosing the right procedure for the underlying deformity and wearing supportive shoes afterward can help protect and maintain the correction."
  }
];

const sectionNavItems = [
  { id: "tailors-overview", label: "Overview" },
  { id: "tailors-about", label: "What Is a Tailor’s Bunion?" },
  { id: "tailors-symptoms", label: "Symptoms" },
  { id: "tailors-causes", label: "Causes" },
  { id: "tailors-treatment", label: "Non-Surgical Care" },
  { id: "tailors-surgery-options", label: "How Surgery Works" },
  { id: "tailors-recovery", label: "Recovery" },
  { id: "tailors-results", label: "Results" },
  { id: "tailors-risks", label: "Risks" },
  { id: "consultation", label: "Consultation" },
  { id: "tailors-faq", label: "FAQs" },
  { id: "tailors-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function TailorsBunionSurgeryPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("tailors-overview");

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
          aria-label="Tailor’s bunion surgery page sections"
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

      <section className="service-hero" id="tailors-overview">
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

            <h1 className="capitalize-text">Tailor’s Bunion Surgery</h1>

            <p>
              More comfort in every step. At Florida Foot Institute, Regenerative Foot and Ankle Medicine, we design the
              procedure to fit your foot, your symptoms, and your goals for
              getting back to your usual activities.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT IS A TAILOR’S BUNION?
      ===================================================== */}

      <section className="intro-section" id="tailors-about">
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

            <h2 className="capitalize-text">What Is a Tailor’s Bunion?</h2>

            <p>
              A tailor’s bunion might seem like a small bump, but it can cause a
              lot of discomfort. Shoes can rub against it, making the skin sore,
              and walking around New York City can leave the outside of your
              foot aching. If wider shoes, padding, and other treatments stop
              working, tailor’s bunion surgery can fix the problem and ease your
              pain.
            </p>

            <p>
              A tailor’s bunion, or bunionette, is a bony bump at the base of
              the little toe. It forms near the head of the fifth metatarsal
              bone, where the fifth toe connects to the foot. The metatarsal may
              point outward while the little toe turns inward, making the
              outside of the foot look and feel wider. It is similar to a
              regular bunion, although a regular bunion develops at the big toe
              joint on the opposite side of the foot.
            </p>

            <a href="#tailors-surgery-options" className="text-link">
              Learn How Surgery Works
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          SYMPTOMS (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="tailors-symptoms">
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
          <span className="eyebrow">SYMPTOMS</span>

          <h2 className="capitalize-text">
            What Are the Symptoms of a Tailor’s Bunion?
          </h2>

          <p>
            Some people have a visible bump without much pain. For others,
            pressure from closed-toe shoes causes the area to become sore and
            inflamed. Tailor’s bunion symptoms may include:
          </p>
        </motion.div>

        <div className="symptom-grid">
          {symptomItems.map((item, index) => (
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
                delay: (index % 3) * 0.06
              }}
            >
              <span className="symptom-number">0{index + 1}</span>
              <h3 className="capitalize-text">{item}</h3>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =====================================================
          CAUSES (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="tailors-causes">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatrist evaluating a tailor’s bunion"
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

          <h2 className="capitalize-text">
            Why Did I Develop a Tailor’s Bunion?
          </h2>

          <p>
            Often, tailor’s bunions develop because of the way your foot is
            shaped. You might have a larger fifth metatarsal head, a curved
            metatarsal bone, loose ligaments, or a naturally wide forefoot. High
            arches, uneven pressure when walking, or past foot injuries can also
            play a role.
          </p>

          <p>
            Shoes often make the problem worse. Narrow shoes, pointed toes, and
            high heels press against the bump, and this constant rubbing can
            lead to pain and swelling, even if you didn’t feel discomfort
            before. Switching to different shoes might help with irritation, but
            it won’t move the bone back into place.
          </p>
        </motion.div>
      </section>

      {/* =====================================================
          NON-SURGICAL TREATMENT & WHEN TO CONSIDER SURGERY (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="tailors-treatment">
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
          <span className="eyebrow">CONSERVATIVE CARE</span>

          <h2 className="capitalize-text">
            Can a Tailor’s Bunion Be Treated Without Surgery?
          </h2>

          <p>
            We usually start with non-surgical treatments. Shoes with a wider
            toe area give your foot more space, and padding or toe spacers can
            protect the sore spot from rubbing. Custom orthotics can help when
            your foot anatomy or gait mechanics cause excessive pressure on the
            outside of your foot.
          </p>

          <p>
            Using ice and anti-inflammatory medicine can help reduce swelling
            when symptoms flare up. If the tissue around your toe joint is very
            inflamed, a corticosteroid injection might be recommended. These
            treatments can make it easier to wear shoes and walk, but they won’t
            get rid of the bony bump.
          </p>

          <p>
            <strong>When Should I Consider Surgery?</strong> Many patients
            decide to move forward after they’ve tried other treatments and
            still can’t find lasting relief. If pain makes it difficult to work,
            exercise, or get around the city, it may be time to discuss surgery.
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
            alt="Patient walking comfortably in supportive shoes"
          />
        </motion.div>
      </section>

      {/* =====================================================
          EVALUATION (EDITORIAL REVERSE)
      ===================================================== */}

      <section className="editorial-section editorial-reverse">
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
          <span className="eyebrow">EVALUATION &amp; PLANNING</span>

          <h2 className="capitalize-text">
            How Does Florida Foot Institute, Regenerative Foot and Ankle Medicine Evaluate a Tailor’s Bunion?
          </h2>

          <p>
            We start by listening to your experience. Your podiatrist will ask
            when your pain began, which shoes make it worse, and how it affects
            your daily life. We’ll also look at your medical history and any
            treatments you’ve already tried.
          </p>

          <p>
            During your exam, we check the position of your fifth toe, how your
            joints move, any calluses or skin irritation, and how you put weight
            on your foot. Weight-bearing X-rays help us see the fifth metatarsal
            clearly and understand why the bump developed. Because every foot is
            different, the surgery is tailored to your specific foot shape.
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
            alt="Evaluation and imaging for tailor’s bunion"
          />
        </motion.div>
      </section>

      {/* =====================================================
          HOW SURGERY WORKS (OPTIONS GRID)
      ===================================================== */}

      <section className="options-section" id="tailors-surgery-options">
        <div className="service-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">HOW SURGERY WORKS</span>

            <h2 className="capitalize-text">
              How Does Tailor’s Bunion Surgery Work?
            </h2>

            <p>
              The main goal of tailor’s bunion surgery is to relieve pressure on
              the outside of your foot and move the bone into a better position.
              The exact approach depends on what we find during your exam and on
              your X-rays.
            </p>
          </motion.div>

          <div className="options-grid">
            {surgicalApproaches.map((item, index) => (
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
          DAY OF SURGERY (DIAGNOSIS SECTION)
      ===================================================== */}

      <section className="diagnosis-section">
        <div className="service-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">OUTPATIENT CARE</span>

            <h2 className="capitalize-text">
              What Happens on the Day of Surgery?
            </h2>

            <p>
              Patients visit Florida Foot Institute, Regenerative Foot and Ankle Medicine’s Downtown New York surgical
              center, where tailor’s bunion surgery is usually done as an
              outpatient procedure.
            </p>
          </motion.div>

          <div className="diagnosis-grid">
            <div>
              <h3 className="capitalize-text">01. Comfort &amp; Anesthesia</h3>
              <p>
                Your foot will be numbed with local or regional anesthesia, and
                you may also receive sedation to help you relax during the
                procedure.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">02. Protection &amp; Closure</h3>
              <p>
                Once the correction is complete, the incision is closed and the
                foot is placed in a protective dressing, surgical shoe, or
                surgical boot.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">03. Going Home</h3>
              <p>
                You will return home the same day with clear instructions for
                medication, elevation, walking, and incision care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="tailors-recovery">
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
            alt="Recovery from tailor’s bunion surgery"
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
            Recovery looks different for each patient because not all tailor’s
            bunions need the same procedure. Some people can put weight on their
            foot right away in a protective boot, while others need to avoid
            pressure as the bone starts to heal. We’ll help you plan for the
            walking, stairs, and travel that are part of life in New York.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>First few weeks: rest with the foot elevated</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Bone healing typically takes about 6 to 8 weeks</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Many patients wear roomier shoes at 6 to 12 weeks</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Physical therapy or gentle exercises support flexibility</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS BANNER
      ===================================================== */}

      <section className="results-section" id="tailors-results">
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
            <span className="eyebrow">EXPECTED OUTCOMES</span>

            <h2 className="capitalize-text">What Results Can I Expect?</h2>

            <p>
              Most people choose surgery so they can walk, exercise, and wear
              shoes without constant pain. Surgery can relieve pressure, help
              your shoes fit better, and smooth out the side of your foot.
            </p>

            <p>
              You’ll see the results gradually as swelling goes down. Wearing
              supportive shoes and following your recovery plan helps protect
              your foot for the best outcome. While many people can wear more
              types of shoes afterward, tight or high-heeled shoes may still
              bother your fifth toe.
            </p>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          RISKS (CENTER SECTION + SYMPTOM GRID)
      ===================================================== */}

      <section className="center-section" id="tailors-risks">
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
            Smoking, poor circulation, uncontrolled diabetes, and some other
            health conditions can make recovery harder. We’ll carefully review
            your health before recommending surgery.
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
              <span className="symptom-number">0{index + 1}</span>
              <h3 className="capitalize-text">{item}</h3>
            </motion.div>
          ))}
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
            WHY CHOOSE Florida Foot Institute, Regenerative Foot and Ankle Medicine?
          </span>

          <h2 className="capitalize-text">
            Find Relief From a Painful Tailor’s Bunion
          </h2>

          <p>
            With Midtown and Florida locations and an outpatient
            surgical facility in Downtown New York City, your evaluation,
            procedure, and follow-up care can all be coordinated within one
            practice. Schedule a consultation to find out if tailor’s bunion
            surgery is right for you.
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

      <section className="faq-section" id="tailors-faq">
        <div className="service-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">TAILOR’S BUNION SURGERY FAQ</span>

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

      {/* <section className="locations-section" id="tailors-locations">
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
