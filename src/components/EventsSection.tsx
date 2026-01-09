import { motion } from "framer-motion";
import EventCard from "./EventCard";
import event18 from "@/assets/event-18.jpg";
import eventLaurea from "@/assets/event-laurea.jpg";
import eventCorporate from "@/assets/event-corporate.jpg";
import eventParty from "@/assets/event-party.jpg";

const events = [
  {
    title: "Feste 18 Anni",
    description:
      "Celebra il tuo diciottesimo in grande stile. Una location esclusiva con DJ professionisti, luci spettacolari e tutto ciò che serve per rendere il tuo ingresso nell'età adulta indimenticabile.",
    image: event18,
  },
  {
    title: "Feste di Laurea",
    description:
      "Hai raggiunto un traguardo importante, festeggialo come meriti. Brindisi, musica e un'atmosfera elegante per celebrare il tuo successo con amici e famiglia.",
    image: eventLaurea,
  },
  {
    title: "Eventi Aziendali",
    description:
      "Meeting, cene aziendali, team building e feste di fine anno. Spazi versatili e servizio professionale per eventi corporate che lasciano il segno.",
    image: eventCorporate,
  },
  {
    title: "Feste Private",
    description:
      "Compleanni, anniversari, ricorrenze speciali. Qualunque sia l'occasione, trasformiamo la tua festa in un evento esclusivo e personalizzato nei minimi dettagli.",
    image: eventParty,
  },
];

const EventsSection = () => {
  return (
    <section id="eventi" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-4 text-xs uppercase tracking-[0.2em] text-primary border border-primary/30 rounded-full">
            I Nostri Eventi
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Cosa <span className="text-gradient-gold">Festeggiamo</span>?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Dalla festa dei 18 anni agli eventi aziendali, ogni celebrazione
            merita una location all'altezza. Scopri come possiamo rendere il tuo
            evento unico.
          </p>
        </motion.div>

        {/* Events Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {events.map((event, index) => (
            <EventCard
              key={event.title}
              title={event.title}
              description={event.description}
              image={event.image}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default EventsSection;
