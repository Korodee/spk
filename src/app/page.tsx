"use client";
import { motion, Variants } from "framer-motion";
import ActivitiesSection from "@/components/ActivitiesSection";
import ExperienceSection from "@/components/ExperienceSection";
import ScheduleSection from "@/components/ScheduleSection";
import ImportantInfoSection from "@/components/ImportantInfoSection";
import UpcomingActivitiesSection from "@/components/UpcomingActivitiesSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import InfoBar from "@/components/InfoBar";
import { BookingButton } from "@/components/BookingButton";

export default function Home() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    <>
      <div className="relative w-full h-screen overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('/hero-img.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60 z-10" />

        <div className="relative z-20 flex flex-col items-center justify-center pt-[52%] md:pt-0 md:h-full text-white font-sans">
          <motion.div
            className="text-center"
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

            {/* AMUSEMENT */}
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
          </motion.div>
        </div>

        <motion.div
          className="absolute hidden md:block bottom-10 md:bottom-12 left-1/2 -translate-x-1/2 w-full z-30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 100 }}
        >
          <InfoBar />
        </motion.div>
      </div>

      <section className="relative py-20 px-4 overflow-hidden">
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
      
          <div className="mt-12">
            <div className="grid md:grid-cols-2 gap-6">

              {/* Horaire régulier */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 
                              border border-white/10 text-center flex flex-col 
                              items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-12 h-12 text-orange-400 mb-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 6v6l4 2" />
                </svg>
                <span className="text-sm font-bold uppercase tracking-widest 
                                text-orange-400 mb-4">
                  Horaire régulier
                </span>

                <h3 className="text-2xl md:text-3xl font-black mb-4">
                  Vendredi au lundi
                </h3>

                <p className="text-4xl md:text-5xl font-extrabold text-orange-400">
                  12 h à 17 h
                </p>

                <p className="text-gray-300 mt-4">
                  Ouvert à tous, sans réservation.
                </p>
              </div>

              {/* Ouverture sur réservation */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 
                              border border-white/10 text-center flex flex-col 
                              items-center justify-center">

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-12 h-12 text-purple-400 mb-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span className="text-sm font-bold uppercase tracking-widest 
                                text-purple-400 mb-4">
                  Sur réservation
                </span>

                <h3 className="text-2xl md:text-3xl font-black mb-4">
                  En dehors de nos heures régulières
                </h3>

                <p className="text-2xl font-extrabold text-purple-400">
                  Groupes de 4 personnes et plus
                </p>

                <p className="text-gray-300 mt-4">
                  Contactez-nous pour planifier votre visite !
                </p>
              </div>

            </div>

            {/* Appel téléphonique */}
            <div className="mt-8 text-center">

              <h3 className="text-2xl font-black mb-4">
                Appelez-nous !
              </h3>

              <a
                href="tel:+14186933334"
                className="inline-flex items-center justify-center gap-3
                          bg-orange-500 hover:bg-orange-600
                          text-white font-black text-2xl
                          px-8 py-4 rounded-xl shadow-lg
                          transition-all duration-300
                          hover:scale-105"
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
