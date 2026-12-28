"use client";

import { motion, type Variants } from "framer-motion";
import ActivitiesSection from "@/components/ActivitiesSection";
import ExperienceSection from "@/components/ExperienceSection";
import ScheduleSection from "@/components/ScheduleSection";
import ImportantInfoSection from "@/components/ImportantInfoSection";
import UpcomingActivitiesSection from "@/components/UpcomingActivitiesSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import InfoBar from "@/components/InfoBar";
import { BookingButton } from "@/components/BookingButton";

const horaires = [
  { jour: "Dimanche", amusement: "9 h à 23 h", karting: "12 h à 17 h" },
  { jour: "Lundi", amusement: "9 h à 23 h", karting: "12 h à 17 h" },
  { jour: "Mardi", amusement: "9 h à 23 h", karting: "Sur réservation" },
  { jour: "Mercredi", amusement: "9 h à 23 h", karting: "Sur réservation" },
  { jour: "Jeudi", amusement: "9 h à 23 h", karting: "Sur réservation" },
  { jour: "Vendredi", amusement: "9 h à minuit", karting: "12 h à 17 h" },
  { jour: "Samedi", amusement: "9 h à minuit", karting: "12 h à 17 h" },
];

function GrilleHoraire({ activite }: { activite: "amusement" | "karting" }) {
  return (
    <dl
      lang="fr"
      aria-label={activite === "karting" ? "Horaire du karting" : "Horaire général"}
      className="mx-auto flex max-w-md flex-wrap justify-center gap-2 md:max-w-4xl"
    >
      {horaires.map((ligne) => {
        const heures = ligne[activite];
        const accent = heures === "Sur réservation" || heures.endsWith("minuit");

        return (
          <div
            key={ligne.jour}
            className="min-w-0 basis-[calc(25%_-_0.375rem)] rounded-xl border border-white/20 bg-black/50 py-2.5 text-center text-xs backdrop-blur-sm md:flex-1 md:text-sm"
          >
            <dt className={accent ? "font-bold text-purple-300" : "font-bold text-orange-300"}>
              {ligne.jour}
            </dt>
            <dd className="mt-1 break-words font-semibold text-white">
              {heures}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 10 },
    },
  };

  return (
    <>
      <div className="relative flex min-h-screen w-full flex-col overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/hero-img.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60 z-10" />

        <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-3 pt-28 pb-10 text-white font-sans">
          <motion.div
            className="w-full max-w-4xl text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              className="text-lg md:text-xl px-4 tracking-widest uppercase mb-4 text-gray-300"
              variants={itemVariants}
            >
              Passer une journée inoubliable
            </motion.p>

            <motion.h1
              className="spk-hero-title text-5xl md:text-8xl font-black"
              variants={itemVariants}
            >
              Amusement
            </motion.h1>
            <motion.h2
              className="spk-hero-title text-5xl md:text-8xl font-black"
              variants={itemVariants}
            >
              SPK
            </motion.h2>

            <motion.div variants={itemVariants} className="mt-8">
              <BookingButton
                className="px-10 py-4 font-semibold text-white uppercase tracking-wider bg-gradient-to-r from-orange-500 to-purple-600 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer"
                whileHover={{ boxShadow: "0px 0px 20px rgb(255,255,255,0.4)" }}
              >
                Réserver
              </BookingButton>
            </motion.div>

            <motion.section
              variants={itemVariants}
              className="mt-7"
              aria-labelledby="heures-ouverture"
            >
              <h2
                id="heures-ouverture"
                className="mb-3 text-xs font-bold uppercase tracking-widest text-white md:text-sm"
              >
                Ouvert tous les jours dès <span className="whitespace-nowrap text-orange-300">9 h</span>
              </h2>
              <GrilleHoraire activite="amusement" />
            </motion.section>
          </motion.div>
        </div>

        <motion.div
          className="relative hidden md:block w-full z-30 pb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 100 }}
        >
          <InfoBar />
        </motion.div>
      </div>

      <section className="relative py-20 px-3 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/kart4_tronqué.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 max-w-5xl mx-auto text-center text-white">
          <p className="text-orange-400 uppercase tracking-widest font-bold">
            Saison de karting hivernale 2026-2027
          </p>
          <h2 className="text-3xl md:text-5xl font-black mt-3">
            Nouvel horaire
          </h2>
          <p className="text-gray-200 max-w-3xl mx-auto mt-6 text-lg md:text-xl">
            Venez profiter de notre piste de karting avec notre horaire hivernal !
          </p>

          <div className="mt-8">
            <GrilleHoraire activite="karting" />

            <div className="mx-auto mt-6 max-w-2xl space-y-2 text-sm text-gray-200 md:text-base">
              <p>
                <strong className="text-orange-300">Sans réservation</strong>
                {" "}du vendredi au lundi, de 12 h à 17 h. Ouvert à tous.
              </p>
              <p>
                <strong className="text-purple-300">Sur réservation</strong>
                {" "}en dehors de ces heures, pour les groupes de 4 personnes ou plus.
              </p>
            </div>

            {/* Appel téléphonique */}
            <div className="mt-8 text-center">
              <h3 className="text-2xl font-black mb-4">Appelez-nous !</h3>
              <a
                href="tel:+14186933334"
                className="inline-flex items-center justify-center gap-3 bg-orange-500 hover:bg-orange-600 text-white font-black text-2xl px-8 py-4 rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3l2 5-3 2
                      a16 16 0 007 7l2-3 5 2v3
                      a2 2 0 01-2 2C10.16 21 3 13.84 3 5z"
                  />
                </svg>
                418-693-3334
              </a>
            </div>
          </div>
        </div>
      </section>

      <ActivitiesSection />
      <UpcomingActivitiesSection />
      <ExperienceSection />
      <ScheduleSection />
      <ImportantInfoSection />
      <FAQSection />
      <Footer />
    </>
  );
}
