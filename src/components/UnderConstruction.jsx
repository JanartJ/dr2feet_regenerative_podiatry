import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Construction, MapPin } from "lucide-react";

import "./services/allServices/NailFungalTreatments/ServicePage.css";
import heroImage from "../assets/footcare1.jpg";

/*
|--------------------------------------------------------------------------
| IMAGES
|--------------------------------------------------------------------------
*/

const IMAGES = {
  hero: heroImage,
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
| COMPONENT
|--------------------------------------------------------------------------
*/

export default function UnderConstructionPage() {
  return (
    <main className="service-page">
      {/* =====================================================
          HERO
      ===================================================== */}

      {/* <section className="service-hero" id="under-construction-overview">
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
              Florida Foot Institute, Regenerative Foot and Ankle Medicine · FLORIDA, NYC
            </span>

            <h1 className="capitalize-text">Page Under Construction</h1>

            <p>
              We are currently updating this page with detailed information
              about our treatments and services. Thank you for your patience—
              please check back soon.
            </p>

            <a href="#consultation" className="gold-button">
              Contact Our Office
              <ArrowRight size={17} />
            </a>
          </motion.div>
        </div>
      </section> */}

      {/* =====================================================
          STATUS MESSAGE
      ===================================================== */}

      <section className="intro-section">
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
            <div style={{ marginBottom: "18px" }}>
              <Construction size={36} />
            </div>

            <span className="eyebrow">COMING SOON</span>

            <h2 className="capitalize-text">
              We Are Working Behind the Scenes
            </h2>

            <p>
              In the meantime, our team in Midtown and Florida is
              available to answer your questions and help you schedule an
              appointment directly.
            </p>

            <a href="/" className="text-link">
              Return to Home
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* =====================================================
          CONSULTATION CTA
      ===================================================== */}

      {/* <section className="consultation-section" id="consultation">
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
            NEED IMMEDIATE ASSISTANCE?
          </span>

          <h2 className="capitalize-text">Schedule a Consultation</h2>

          <p>
            Don’t wait for this page to launch. Reach out to Florida Foot Institute, Regenerative Foot and Ankle Medicine in
            Midtown or Florida to speak with our team today.
          </p>

          <button className="gold-button" type="button">
            Book an Appointment
            <ArrowRight size={17} />
          </button>
        </motion.div>
      </section> */}

      {/* =====================================================
          LOCATIONS
      ===================================================== */}

      {/* <section className="locations-section">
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
