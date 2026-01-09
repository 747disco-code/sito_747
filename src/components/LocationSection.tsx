import { motion } from "framer-motion";
import { Music, Utensils, Camera, Sparkles } from "lucide-react";
import venueInterior from "@/assets/venue-interior.jpg";

const features = [
  {
    icon: Music,
    title: "DJ Professionisti",
    description: "Impianto audio di ultima generazione e DJ esperti per ogni tipo di evento.",
  },
  {
    icon: Utensils,
    title: "Catering Premium",
    description: "Menu personalizzati con ingredienti freschi e opzioni per tutti i gusti.",
  },
  {
    icon: Camera,
    title: "Servizio Fotografico",
    description: "Fotografo professionale per immortalare ogni momento della tua serata.",
  },
  {
    icon: Sparkles,
    title: "Allestimenti Scenografici",
    description: "Decorazioni personalizzate ed effetti speciali per rendere unico il tuo evento.",
  },
];

const LocationSection = () => {
  return (
    <section id="location" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-elevated">
              <img
                src={venueInterior}
                alt="Interni 747 Disco Roma"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-primary/30 rounded-lg -z-10" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-2 mb-4 text-xs uppercase tracking-[0.2em] text-primary border border-primary/30 rounded-full">
              La Location
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
              Un Locale <span className="text-gradient-gold">Completamente Rinnovato</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Lo storico 747 Disco ha cambiato completamente volto. Gli interni
              sono stati completamente ristrutturati con strumentazione di ultima
              generazione, mantenendo la professionalità e l'accoglienza che ci
              contraddistinguono da sempre.
            </p>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationSection;
