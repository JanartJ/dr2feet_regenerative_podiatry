import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Plus,
  MapPin
} from "lucide-react";

import "./CornRemovalSurgeryPage.css";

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

const riskFactors = [
  {
    title: "Bunions",
    text: "The prominent bump of a bunion deformity can lead to the formation of a callus due to increased pressure and friction on the skin surrounding the bump as it rubs against one’s shoe."
  },
  {
    title: "Hammertoes",
    text: "The claw-like contracture of a hammertoe deformity can lead to the formation of corns as the toe rubs up against the shoe or adjacent toes."
  },
  {
    title: "Other Foot Deformities",
    text: "Certain conditions, such as a bone spur, can cause constant rubbing inside your shoe leading to a callused heel."
  },
  {
    title: "Appropriate Shoe Gear",
    text: "Not wearing appropriate shoe gear can expose your skin to excessive friction."
  }
];

const benefitItems = [
  [
    "01",
    "Pain Relief",
    "Surgically removing a corn eases pain and discomfort associated with hard pressure points, particularly while wearing shoes."
  ],
  [
    "02",
    "Prevent Inflammation",
    "Reduces ongoing rubbing against footwear that can otherwise cause further inflammation around the toe."
  ],
  [
    "03",
    "Wound Prevention",
    "Addresses deep, hard centers before they worsen and, in a worst-case scenario, create an open wound on your foot."
  ],
  [
    "04",
    "Footwear Freedom",
    "Helps you return to wearing the shoes you want comfortably, including open-toed footwear."
  ],
  [
    "05",
    "Lasting Confidence",
    "Removes unsightly corns so you no longer feel embarrassed by the appearance of your feet."
  ],
  [
    "06",
    "Root-Cause Correction",
    "Addresses underlying joint deformities when needed to help prevent painful corns from returning."
  ]
];

const faqItems = [
  {
    question: "How do I know if I need corn removal surgery?",
    answer:
      "If you have painful corns that you have been unable to remove through non-surgical methods, then corn removal surgery may be your final option to get rid of them. While not all corns are painful, it’s especially important to monitor them if you have a medical condition such as diabetes, in which case a corn can turn into an open wound that struggles to heal."
  },
  {
    question: "Is corn removal surgery painful?",
    answer:
      "Not really, as you will be numb after the surgery. Once the anesthetic has worn off, you may take an over-the-counter anti-inflammatory medication to help give you relief if necessary. You will be required to ice and elevate your foot as much as possible the first week after surgery and you will be required to wear a surgical shoe for two weeks."
  },
  {
    question: "How much does corn removal surgery cost?",
    answer:
      "Most private health insurance companies will cover some or all of the cost. If you do not have health insurance, you can ask about financing or payment options during your consultation."
  }
];

const sectionNavItems = [
  { id: "corn-overview", label: "Overview" },
  { id: "corn-about", label: "Corns & Calluses" },
  { id: "corn-causes", label: "Causes" },
  { id: "corn-risk-factors", label: "Risk Factors" },
  { id: "corn-prevention", label: "Prevent Corns" },
  { id: "corn-surgery", label: "Surgery" },
  { id: "corn-benefits", label: "Benefits" },
  { id: "corn-procedure", label: "Procedure" },
  { id: "corn-recovery", label: "Recovery" },
  { id: "corn-results", label: "Results" },
  { id: "consultation", label: "Consultation" },
  { id: "corn-faq", label: "FAQs" },
  { id: "corn-locations", label: "Locations" }
];

/*
|--------------------------------------------------------------------------
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function CornRemovalSurgeryPage() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeSection, setActiveSection] = useState("corn-overview");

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

    const nav = document.querySelector(".corn-section-nav");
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
    <main className="corn-page">
      {/* SECTION NAVIGATION */}
      <div className="corn-section-nav">
        <nav
          className="corn-section-nav-inner"
          aria-label="Corn removal surgery page sections"
          ref={sectionNavRef}
        >
          {sectionNavItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-section-id={item.id}
              className={`corn-section-nav-link ${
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

      <section className="corn-hero" id="corn-overview">
        <div
          className="corn-hero-bg"
          style={{
            backgroundImage: `url(${IMAGES.hero})`
          }}
        />

        <div className="corn-hero-overlay" />

        <div className="corn-container">
          <motion.div
            className="corn-hero-content"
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

            <h1 className="capitalize-text">Corn Removal Surgery</h1>

            <p>
              Expert surgical and preventative care at Florida Foot Institute, Regenerative Foot and Ankle Medicine to
              relieve pain, correct underlying pressure, and restore comfort in
              every step.
            </p>

            <a href="#consultation" className="gold-button">
              Schedule a Consultation
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          INTRO: WHAT ARE CORNS AND CALLUSES?
      ===================================================== */}

      <section className="intro-section" id="corn-about">
        <div className="corn-container">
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

            <h2 className="capitalize-text">What are Corns and Calluses?</h2>

            <p>
              Corns and calluses are hard thickened layers of skin that develop
              because the skin is trying to protect the soft tissue overlying
              prominent areas of bone from surrounding pressure and friction.
            </p>

            <p>
              Corns and calluses typically develop on the toes and feet and
              fingers and hands. Both conditions are often confused with one
              another and can be distinguished by their location.
            </p>

            <p>
              Corns generally occur at pressure points, typically on the top or
              side of toes, and can be very thickened and painful whereas
              calluses form on the weight-bearing part of feet and they are
              flatter, wider, and less painful.
            </p>

            <a href="#corn-surgery" className="text-link">
              Learn More
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          CAUSES (SPLIT SECTION)
      ===================================================== */}

      <section className="split-section" id="corn-causes">
        <div className="split-image">
          <motion.img
            src={IMAGES.doctor}
            alt="Podiatry evaluation for corns and calluses"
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

          <h2 className="capitalize-text">What Causes Corns and Calluses?</h2>

          <p>
            Some corns and calluses on the feet develop simply because of one’s
            anatomy or a foot deformity. However, in most cases, corns and
            calluses are caused by ill-fitting shoes.
          </p>

          <p>
            High-heeled shoes are the worst offender as they place a tremendous
            amount of pressure on the toes and feet making women four times more
            likely than men to suffer from corns and calluses. Other risk
            factors include wearing shoes or sandals without socks due to
            rubbing and friction.
          </p>

          <ul className="check-list">
            <li>
              <span />
              Foot anatomy or structural deformity
            </li>
            <li>
              <span />
              Ill-fitting or tight footwear
            </li>
            <li>
              <span />
              High-heeled shoes (4× higher risk in women)
            </li>
            <li>
              <span />
              Wearing shoes or sandals without socks
            </li>
          </ul>
        </motion.div>
      </section>

      {/* =====================================================
          RISK FACTORS (GRID)
      ===================================================== */}

      <section className="options-section" id="corn-risk-factors">
        <div className="corn-container">
          <motion.div
            className="options-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">RISK FACTORS</span>

            <h2 className="capitalize-text">
              What are the risk factors for Corns and Calluses?
            </h2>

            <p>
              Structural foot deformities and inappropriate footwear can create
              ongoing friction and pressure points.
            </p>
          </motion.div>

          <div className="options-grid">
            {riskFactors.map((item, index) => (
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
                  delay: index * 0.08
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
          PREVENTION (EDITORIAL)
      ===================================================== */}

      <section className="editorial-section" id="corn-prevention">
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
          <span className="eyebrow">PREVENTION</span>

          <h2 className="capitalize-text">How do I prevent Corns and Calluses?</h2>

          <p>
            At Florida Foot Institute, Regenerative Foot and Ankle Medicine, our main focus is to reduce and prevent the
            formation of corns and calluses by alleviating the friction and
            pressure that’s causing them to form in the first place. This
            involves taking a detailed patient history which will include
            discussing what type of daily and recreational activities you
            perform and the types of shoes that you wear while performing such
            activities.
          </p>

          <p>
            Our doctors will educate you on the pros and cons of different shoe
            gear for different activities. Wearing the appropriate shoe will
            significantly reduce unnecessary pressure in areas of high risk. At
            Florida Foot Institute, Regenerative Foot and Ankle Medicine, our doctors make custom-molded orthotics
            specifically designed to support the unique structure of your feet.
            Our custom orthotics will match the precise way that you walk and
            run, cushioning, and support your feet with each step. By
            controlling the way you move and how your foot strikes the ground,
            our orthotics will help reduce and eliminate faulty biomechanical
            forces that cause painful corns and calluses to develop.
          </p>

          <a href="#consultation" className="text-link">
            Schedule an Evaluation
            <ArrowRight size={16} />
          </a>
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
          <img src={IMAGES.walking} alt="Custom orthotics and preventative foot care" />
        </motion.div>
      </section>

      {/* =====================================================
          WHAT IS CORN REMOVAL SURGERY? (EDITORIAL REVERSE)
      ===================================================== */}

      <section
        className="editorial-section editorial-reverse"
        id="corn-surgery"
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
          <span className="eyebrow">SURGICAL TREATMENT</span>

          <h2 className="capitalize-text">What is Corn Removal Surgery?</h2>

          <p>
            Corn removal surgery often occurs after non-surgical attempts have
            failed, including changing shoe wear, padding, strappings, icing,
            shaving the corn, or after the application of creams, plasters, and
            even acid treatments. Corns are tightly compacted kernels of dead
            skin, they are resistant to many topical treatments, so for many of
            our patients in New York City corn removal surgery is the chosen
            method of treatment.
          </p>

          <p>
            Corn removal surgery is a quick outpatient procedure that usually
            takes less than 20 minutes to perform. A local anesthetic is used to
            numb the area, a sterile scalpel is used to carefully shave off the
            dead skin all the way to the root of the corn. In some cases when
            the joints of a toe are normal and a corn forms resulting from the
            use of improper fitting shoes, removal of just the corn is possible
            without any further surgery required. However, in most cases, corns
            form when the joint of the toe bends out of shape, such as in a
            hammertoe or bunion deformity, causing the overlying skin to rub
            into the shoe. When this occurs, the joint has to be repaired at the
            same time the corn is removed to help assure that the corn will not
            reoccur. At Florida Foot Institute, Regenerative Foot and Ankle Medicine, our New York City corn removal surgery
            providers will treat your corns to alleviate the pain and unsightly
            appearance of your corns.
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
          <img src={IMAGES.consultation} alt="Corn removal surgery consultation" />
        </motion.div>
      </section>

      {/* =====================================================
          BENEFITS
      ===================================================== */}

      <section className="benefits-section" id="corn-benefits">
        <div className="corn-container">
          <motion.div
            className="benefits-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">BENEFITS</span>

            <h2 className="capitalize-text">Benefits of Corn Removal Surgery</h2>

            <p>
              Corns often occur on parts of your feet that don’t actually bear
              weight, such as on the side, in-between, and on top of your toes.
              Because they are hard at the center, they can cause pain and in a
              worst-case scenario, create an open wound on your foot.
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
          PROCEDURE (DIAGNOSIS-STYLE SECTION)
      ===================================================== */}

      <section className="diagnosis-section" id="corn-procedure">
        <div className="corn-container">
          <motion.div
            className="diagnosis-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">THE PROCEDURE</span>

            <h2 className="capitalize-text">
              The Corn Removal Surgery Procedure
            </h2>

            <p>
              The main goal of corn removal surgery is to relieve the pain
              associated with the deformity and correct the cause of the corn.
              There are many different surgical techniques to correct painful
              corns that depend on the severity of the corns. The surgeons at
              Florida Foot Institute, Regenerative Foot and Ankle Medicine are exceptionally trained to thoroughly evaluate
              the biomechanical nature of the corn to properly correct the
              condition. During corn removal surgery New York City Podiatrists
              at Gotham can perform this treatment as a short outpatient
              procedure, under monitored IV anesthesia.
            </p>
          </motion.div>

          <div className="diagnosis-grid">
            <div>
              <h3 className="capitalize-text">01. Removing the Root</h3>
              <p>
                On average, it can take up to 20 minutes to remove each corn. A
                typical surgery aims to shave away the outer layers of dead skin
                with a scalpel until the root is reached and also removed.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">02. Balancing the Joint</h3>
              <p>
                An incision may then be made to expose the bones that make up
                the toe to correct the position of the toe and balance the
                forces so the deformity does not return.
              </p>
            </div>

            <div>
              <h3 className="capitalize-text">03. Closure &amp; Protection</h3>
              <p>
                Once the position of the toe is corrected, the incision will be
                closed with stitches. The entire area is then bandaged and a
                surgical shoe will be applied to your foot.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          RECOVERY
      ===================================================== */}

      <section className="recovery-section" id="corn-recovery">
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
          <img src={IMAGES.recovery} alt="Recovery from corn removal surgery" />
        </motion.div>

        <motion.div
          className="recovery-content"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={fadeUp}
        >
          <span className="eyebrow">RECOVERY</span>

          <h2 className="capitalize-text">Recovery from Corn Removal Surgery</h2>

          <p>
            As always, care post-surgery is very important, and at Gotham
            Footcare we are equally focused on helping with a speedy recovery.
            Most corn removal surgeries require two to three weeks in a
            postoperative boot or shoe.
          </p>

          <p>
            During that time, you will need to limit your activities to reduce
            pressure on your feet and aid in its healing. You will also need to
            refrain from wearing your regular shoes during this time to prevent
            irritating the healing skin.
          </p>

          <div className="recovery-list">
            <div>
              <strong>01</strong>
              <span>2 to 3 weeks in a postoperative boot or shoe</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Limit activities to reduce pressure on your feet</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Refrain from wearing regular shoes while healing</span>
            </div>
            <div>
              <strong>04</strong>
              <span>Follow doctor instructions to prevent recurrence</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* =====================================================
          RESULTS (COSMETIC-STYLE BANNER)
      ===================================================== */}

      <section className="cosmetic-section" id="corn-results">
        <div
          className="cosmetic-bg"
          style={{
            backgroundImage: `url(${IMAGES.procedure})`
          }}
        />

        <div className="cosmetic-overlay" />

        <div className="corn-container">
          <motion.div
            className="cosmetic-content"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">EXPECTED OUTCOMES</span>

            <h2 className="capitalize-text">
              Results from Corn Removal Surgery
            </h2>

            <p>
              After healing from corn removal surgery NYC patients will see a
              visible difference in how their foot looks compared to before
              surgery. This is particularly true if you had multiple corns with
              a rough appearance that have made you avoid wearing shoes that show
              off your feet.
            </p>

            <p>
              The other result is that you should now be pain-free when you
              participate in your regular activities. In some cases, corns can
              develop again, so it’s important to take care of your feet by
              carefully following all doctor instructions to prevent any future
              problems.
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
            Your Consultation for Corn Removal Surgery
          </h2>

          <p>
            Corns are not always painful, but they can cause embarrassment. In
            addition, if you’ve tried to remove them in non-surgical ways, such
            as changing shoes or wearing shoe pads, but have not been able to,
            then corn removal surgery could be your best option for correcting
            this condition. If you would like to know more about this process,
            then you will need to book a consultation with Florida Foot Institute, Regenerative Foot and Ankle Medicine. One
            of the surgeons will examine your feet and review your medical
            history before recommending a treatment plan, so make sure to
            contact us by phone or email to set up your consultation.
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

      <section className="faq-section" id="corn-faq">
        <div className="corn-container">
          <motion.div
            className="faq-heading"
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            variants={fadeUp}
          >
            <span className="eyebrow">CORN REMOVAL SURGERY FAQ</span>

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

      {/* <section className="locations-section" id="corn-locations">
        <div className="corn-container">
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
