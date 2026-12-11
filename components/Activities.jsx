"use client";

import "./css/Activities.css";
import { useLanguage } from "../context/LanguageContext";

const ACTIVITIES = {
  fr: [
    {
      icon: "fa-heart-pulse",
      title: "Cliniques & centres médicaux",
      text: "Présentez vos spécialités, vos prestations médicales et vos services aux patients.",
      accent: "primary",
    },
    {
      icon: "fa-plane",
      title: "Agences de voyage & tourisme",
      text: "Mettez en valeur vos destinations, circuits touristiques et offres de voyage.",
      accent: "violet",
    },
    {
      icon: "fa-car",
      title: "Automobile",
      text: "Présentez vos véhicules, pièces détachées, services et offres commerciales.",
      accent: "primary",
    },
    {
      icon: "fa-graduation-cap",
      title: "Formation & éducation",
      text: "Présentez vos formations, programmes, cours et modalités d'inscription.",
      accent: "violet",
    },
    {
      icon: "fa-building",
      title: "Immobilier & construction",
      text: "Valorisez vos biens, projets immobiliers, réalisations et services.",
      accent: "primary",
    },
    {
      icon: "fa-industry",
      title: "Industrie & export",
      text: "Présentez votre entreprise, vos produits, vos activités et vos marchés.",
      accent: "violet",
    },
  ],

  en: [
    {
      icon: "fa-heart-pulse",
      title: "Clinics & Medical Centers",
      text: "Showcase your medical specialties, treatments and patient services.",
      accent: "primary",
    },
    {
      icon: "fa-plane",
      title: "Travel & Tourism Agencies",
      text: "Highlight your destinations, tour packages and travel offers.",
      accent: "violet",
    },
    {
      icon: "fa-car",
      title: "Automotive Businesses",
      text: "Present your vehicles, spare parts, services and commercial offers.",
      accent: "primary",
    },
    {
      icon: "fa-graduation-cap",
      title: "Education & Training",
      text: "Showcase your courses, training programs and enrollment options.",
      accent: "violet",
    },
    {
      icon: "fa-building",
      title: "Real Estate & Construction",
      text: "Highlight your properties, real estate projects and services.",
      accent: "primary",
    },
    {
      icon: "fa-industry",
      title: "Industry & Export",
      text: "Present your company, products, business activities and target markets.",
      accent: "violet",
    },
  ],
};
function Activities() {
  const { language } = useLanguage();

  const content = {
    fr: {
      title: "Des sites adaptés à votre activité",
    },

    en: {
      title: "Websites adapted to your business",
    },
  };

  const t = content[language];
  const activities = ACTIVITIES[language];

  return (
    <section id="activites" className="activities">
      <div className="container">

        <h2 className="section-title">
          {t.title}
        </h2>

        <div className="row g-3 activities__grid">
          {activities.map((a) => (
            <div
              className="col-6 col-md-4 col-lg"
              key={a.title}
            >
              <div className="card activities__card h-100">

                <span
                  className={`activities__accent activities__accent--${a.accent}`}
                ></span>

                <i
                  className={`fa-solid ${a.icon} activities__icon`}
                ></i>

                <h3 className="activities__title">
                  {a.title}
                </h3>

                <p className="activities__text">
                  {a.text}
                </p>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Activities;