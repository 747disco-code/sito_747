import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Daniela Costantini",
    date: "Marzo 2025",
    text: "Un compleanno perfetto, cibo buonissimo, staff gentilissimo ed efficientissimo. DJ e fotografo super, insomma una serata perfetta da tutti i punti di vista. Consiglio sicuramente questa location per ogni evento.",
    rating: 5,
  },
  {
    name: "Giovanni Del Beato",
    date: "Marzo 2025",
    text: "Abbiamo festeggiato la festa dei 18 anni di mio figlio al 747. Tutto perfetto, il locale è molto carino, il cibo era veramente molto buono. Anche il DJ è stato molto bravo, cercando di intrattenere e coinvolgere tutti gli invitati.",
    rating: 5,
  },
  {
    name: "Romina Pagnotta",
    date: "Marzo 2025",
    text: "Parlo in primis della gentilezza, cortesia e disponibilità. Cibo ottimo. DJ set adatto a tutti. Fotografo discreto non invadente. Veramente comprensivi ad ogni richiesta nostra e degli invitati.",
    rating: 5,
  },
  {
    name: "Daniela Russo Fiorillo",
    date: "Marzo 2025",
    text: "Discoteca rinnovata, ottima playlist, adatta ai gusti dei partecipanti, DJ simpatico, fotografo onnipresente. Anche il menù interessante, sfiziosi i finger food e apprezzatissime le crepes fatte sul momento.",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="recensioni" className="py-24 bg-background">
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
            Recensioni Verificate
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">
            Cosa Dicono <span className="text-gradient-gold">di Noi</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Non lo diciamo solo noi: chi ha scelto 747 Disco racconta
            un'esperienza indimenticabile, fatta di emozioni e professionalità.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/30 transition-colors"
            >
              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-primary/30 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-primary text-primary"
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-foreground/90 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-foreground">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.date}
                  </p>
                </div>
                <img
                  src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                  alt="Google Review"
                  className="h-6 opacity-60"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
