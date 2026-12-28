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
      className="mx-auto grid w-full max-w-[96rem] grid-cols-2 gap-2 sm:grid-cols-12 sm:gap-3 lg:grid-cols-7 xl:gap-4"
    >
      {horaires.map((ligne, index) => {
        const heures = ligne[activite];
        const accent = heures === "Sur réservation" || heures.endsWith("minuit");
        // Sur tablette, quatre cases sur la première ligne, trois sur la seconde.
        const largeur = index < 4 ? "sm:col-span-3" : "sm:col-span-4";
        const couleur = accent
          ? "border-purple-400/50 border-t-purple-400 bg-[#211232]/90"
          : "border-orange-400/50 border-t-orange-400 bg-[#101723]/90";

        return (
          <div
            key={ligne.jour}
            className={`flex min-w-0 items-center justify-center rounded-xl border border-t-[3px] px-2 py-2 text-center shadow-lg backdrop-blur-md sm:flex-col sm:gap-1 sm:py-3 lg:col-span-1 lg:py-4 xl:gap-2 xl:py-5 2xl:py-6 ${largeur} ${couleur} ${
              index === 0 ? "col-span-2 gap-4" : "flex-col"
            }`}
          >
            <dt className={`text-sm font-bold sm:text-base xl:text-lg 2xl:text-xl ${
              accent ? "text-purple-300" : "text-orange-300"
            }`}>
              {ligne.jour}
            </dt>
            <dd className={`font-extrabold leading-tight text-white tabular-nums ${
              heures === "Sur réservation"
                ? "text-sm sm:text-base lg:text-sm xl:text-lg 2xl:text-xl"
                : "text-base sm:text-lg lg:text-base xl:text-xl 2xl:text-2xl"
            }`}>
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
      <div className="relative flex min-h-[100svh] w-full flex-col">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/hero-img.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60 z-10" />

        <div className="relative z-20 flex flex-1 flex-col items-center justify-center px-3 pt-20 pb-5 text-white font-sans sm:px-6 md:pt-24 md:pb-8 lg:px-8 xl:px-12">
          <motion.div
            className="w-full max-w-[96rem] text-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.p
              className="mb-2 text-xs uppercase tracking-widest text-gray-300 sm:text-base md:mb-4 md:text-xl"
              variants={itemVariants}
            >
              Passer une journée inoubliable
            </motion.p>

            <motion.h1
              className="spk-hero-title text-[clamp(2.5rem,12vw,3rem)] leading-none font-black sm:text-7xl md:text-8xl"
              variants={itemVariants}
            >
              Amusement
            </motion.h1>
            <motion.h2
              className="spk-hero-title text-[clamp(2.5rem,12vw,3rem)] leading-none font-black sm:text-7xl md:text-8xl"
              variants={itemVariants}
            >
              SPK
            </motion.h2>

            <motion.div variants={itemVariants} className="mt-4 md:mt-8">
              <BookingButton
                className="px-10 py-4 font-semibold text-white uppercase tracking-wider bg-gradient-to-r from-orange-500 to-purple-600 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 cursor-pointer"
                whileHover={{ boxShadow: "0px 0px 20px rgb(255,255,255,0.4)" }}
              >
                Réserver
              </BookingButton>
            </motion.div>

            <motion.section
              variants={itemVariants}
              className="mt-5 md:mt-8 xl:mt-10"
              aria-labelledby="heures-ouverture"
            >
              <h2
                id="heures-ouverture"
                className="mb-3 text-base font-black uppercase tracking-wide text-white drop-shadow-lg sm:text-xl md:mb-4 xl:mb-5 xl:text-2xl"
              >
                Ouvert tous les jours dès <span className="whitespace-nowrap text-orange-300">9 h</span>
              </h2>
              <GrilleHoraire activite="amusement" />
            </motion.section>
          </motion.div>
        </div>

        <motion.div
          className="relative z-30 w-full pb-5 md:pb-8 xl:pb-12 max-md:[&_.gap-y-6]:gap-y-2 max-md:[&_.backdrop-blur-md]:bg-black/60"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 100 }}
        >
          <InfoBar />
        </motion.div>
      </div>

      <section className="relative overflow-hidden px-3 py-14 sm:px-6 md:py-20 lg:px-8 xl:px-12">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/kart4_tronqué.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/70" />

        <div className="relative z-10 mx-auto max-w-[96rem] text-center text-white">
          <p className="text-orange-400 uppercase tracking-widest font-bold">
            Saison de karting hivernale 2026-2027
          </p>
          <h2 className="text-3xl md:text-5xl font-black mt-3">
            Nouvel horaire de karting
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
