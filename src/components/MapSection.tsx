import { motion } from "framer-motion";
import { MapPin, Clock, Car } from "lucide-react";

const MapSection = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 mb-4 text-xs uppercase tracking-[0.2em] text-primary border border-primary/30 rounded-full">
              Dove Siamo
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              <span className="text-gradient-gold">Viale J. F. Kennedy, 131</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Il nostro storico locale ha cambiato volto, ma non posizione! Ci
              trovi a Roma Sud, nella zona di Ciampino, facilmente raggiungibile
              dal GRA, Appia, Tuscolana, Cinecittà, EUR, Ardeatina, Laurentina e
              Romanina.
            </p>

            {/* Info Cards */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border">
                <MapPin className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Indirizzo
                  </h3>
                  <p className="text-muted-foreground">
                    Viale J. F. Kennedy, 131 - 00043 Ciampino (RM)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border">
                <Car className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Come Raggiungerci
                  </h3>
                  <p className="text-muted-foreground">
                    Facilmente accessibile dal GRA - Uscita Appia/Ciampino. Ampio
                    parcheggio disponibile.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-card rounded-lg border border-border">
                <Clock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Appuntamenti
                  </h3>
                  <p className="text-muted-foreground">
                    Vuoi visitare la location? Contattaci per fissare un
                    appuntamento gratuito e senza impegno.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-lg overflow-hidden shadow-elevated border border-border">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2975.0896848283145!2d12.5878!3d41.8089!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDQ4JzMyLjAiTiAxMsKwMzUnMTYuMCJF!5e0!3m2!1sit!2sit!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="747 Disco Location"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-2 border-primary/30 rounded-lg -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
