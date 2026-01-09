import { motion } from "framer-motion";
import { Check, Utensils, Music, Camera, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const packages = [
  {
    name: "Pacchetto 7",
    subtitle: "Il classico",
    popular: false,
    features: {
      buffet: ["Torte rustiche alle verdure", "Tramezzini misti", "Cornettini salati", "Pizzette Margherita", "Verdurine gratinate", "Panzerotti fritti misti"],
      cena: ["1 Primo a scelta (caldo o freddo)", "Pennette alla Vodka", "Mezze maniche all'Amatriciana DOP", "Ravioli al pomodoro e basilico"],
      aperitivo: ["Prosecco Bellini", "Succhi di frutta", "Finger food assortiti", "Bruschettine sfiziose"],
      torta: ["Torta a scelta", "Spumante per il brindisi", "Open bar analcolico"],
      servizi: ["Location in esclusiva", "DJ + Animazione", "Fotografo", "Personale di sala", "Pulizia location", "SIAE inclusa"],
    },
  },
  {
    name: "Pacchetto 7-4",
    subtitle: "Il più scelto",
    popular: true,
    features: {
      buffet: ["Tutto del Pacchetto 7", "+ Cascata di Prosciutto Crudo", "+ Mozzarella di Bufala", "+ Ricotta con Pane Tostato", "+ Confettura e Miele"],
      cena: ["1 Primo caldo + 1 Primo freddo", "Pennette alla Vodka", "Mezze maniche all'Amatriciana DOP", "Insalata di Farro", "Pasta fredda con grana e rucola"],
      aperitivo: ["Tutto del Pacchetto 7", "+ Taglieri di Salumi", "+ Taglieri di Formaggi"],
      torta: ["Torta a scelta", "Spumante per il brindisi", "Open bar analcolico"],
      servizi: ["Location in esclusiva", "DJ + Animazione", "Fotografo", "Personale di sala", "Pulizia location", "SIAE inclusa"],
    },
  },
  {
    name: "Pacchetto 7-4-7",
    subtitle: "Il completo",
    popular: false,
    features: {
      buffet: ["Tutto del Pacchetto 7-4", "+ Secondo a scelta:", "Porchetta calda di Ariccia", "Polpette al Vino con Piselli", "Arrosto di Arista o Vitella"],
      cena: ["1 Primo caldo + 1 Primo freddo", "Pennette alla Vodka", "Mezze maniche all'Amatriciana DOP", "Insalata di Farro", "Pasta con Pesto DOP e Pachino"],
      aperitivo: ["Tutto del Pacchetto 7-4", "+ Extra finger food", "+ Selezione premium"],
      torta: ["Torta a scelta", "Spumante per il brindisi", "Open bar analcolico"],
      servizi: ["Location in esclusiva", "DJ + Animazione", "Fotografo", "Personale di sala", "Pulizia location", "SIAE inclusa"],
    },
  },
];

const PackagesSection = () => {
  return (
    <section id="pacchetti" className="py-24 bg-secondary/30">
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
            Party All-Inclusive
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            I Nostri <span className="text-gradient-gold">Pacchetti</span>
          </h2>
          <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
            Niente sorprese al 747 Disco! Dalla nostra lunga esperienza nel
            settore, abbiamo creato pacchetti All-Inclusive dove tutto è già
            pronto per te. Scegli quello più adatto alle tue esigenze.
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className={`relative bg-card rounded-xl border overflow-hidden ${
                pkg.popular
                  ? "border-primary shadow-gold"
                  : "border-border hover:border-primary/50"
              } transition-all duration-300`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-semibold px-4 py-1 rounded-bl-lg">
                  Più Scelto
                </div>
              )}

              {/* Header */}
              <div className="p-6 border-b border-border">
                <h3 className="font-display text-2xl font-bold text-foreground mb-1">
                  {pkg.name}
                </h3>
                <p className="text-muted-foreground">{pkg.subtitle}</p>
              </div>

              {/* Features */}
              <div className="p-6 space-y-6">
                {/* Buffet */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Utensils className="w-4 h-4 text-primary" />
                    <span className="font-semibold text-foreground text-sm uppercase tracking-wider">
                      Buffet
                    </span>
                  </div>
                  <ul className="space-y-1">
                    {pkg.features.buffet.slice(0, 4).map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Check className="w-3 h-3 text-primary mt-1 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Servizi */}
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <span className="font-semibold text-foreground text-sm uppercase tracking-wider">
                      Servizi Inclusi
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 text-xs bg-secondary px-2 py-1 rounded">
                      <Music className="w-3 h-3" /> DJ
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs bg-secondary px-2 py-1 rounded">
                      <Camera className="w-3 h-3" /> Foto
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs bg-secondary px-2 py-1 rounded">
                      <Users className="w-3 h-3" /> Staff
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs bg-secondary px-2 py-1 rounded">
                      SIAE
                    </span>
                  </div>
                </div>

                {/* Highlights */}
                <ul className="space-y-2 pt-4 border-t border-border">
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-primary" />
                    Location in esclusiva
                  </li>
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-primary" />
                    Torta + Spumante inclusi
                  </li>
                  <li className="flex items-center gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 text-primary" />
                    Open bar analcolico
                  </li>
                </ul>
              </div>

              {/* CTA */}
              <div className="p-6 pt-0">
                <Button
                  variant={pkg.popular ? "gold" : "outline"}
                  className="w-full"
                  asChild
                >
                  <a href="#contatti">Richiedi Preventivo</a>
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-muted-foreground mt-12 text-sm"
        >
          Tutti i pacchetti sono personalizzabili. Contattaci per un preventivo
          su misura per il tuo evento.
        </motion.p>
      </div>
    </section>
  );
};

export default PackagesSection;
