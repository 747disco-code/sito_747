import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Phone, MessageCircle, Gift, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PromoPopupProps {
  delayMs?: number;
}

const PromoPopup = ({ delayMs = 5000 }: PromoPopupProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Check if already dismissed in this session
    const dismissed = sessionStorage.getItem("promo-popup-dismissed");
    if (dismissed) {
      setIsDismissed(true);
      return;
    }

    const timer = setTimeout(() => {
      setIsVisible(true);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [delayMs]);

  const handleClose = () => {
    setIsVisible(false);
    setIsDismissed(true);
    sessionStorage.setItem("promo-popup-dismissed", "true");
  };

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50"
          />

          {/* Popup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-lg"
          >
            <div className="relative bg-card border-2 border-primary rounded-2xl overflow-hidden shadow-gold">
              {/* Close Button */}
              <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground transition-colors z-10"
                aria-label="Chiudi"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Badge */}
              <div className="absolute top-4 left-4 flex items-center gap-2 bg-primary/20 text-primary px-3 py-1 rounded-full text-xs font-semibold">
                <Gift className="w-3 h-3" />
                Offerta Speciale
              </div>

              {/* Content */}
              <div className="p-8 pt-16 text-center">
                {/* Icon */}
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl md:text-3xl font-bold mb-2">
                  <span className="text-gradient-gold">Offerta Infrasettimanale</span>
                </h3>

                {/* Subtitle */}
                <p className="text-muted-foreground mb-6">
                  Dal Lunedì al Giovedì
                </p>

                {/* Price Box */}
                <div className="bg-secondary/50 rounded-xl p-6 mb-6">
                  <p className="text-sm text-muted-foreground mb-2">
                    Pacchetto Menu 7 All-Inclusive
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="font-display text-5xl font-bold text-gradient-gold">
                      1.590€
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    per <strong className="text-foreground">40 persone</strong>
                  </p>
                </div>

                {/* Includes */}
                <div className="text-sm text-muted-foreground mb-6">
                  <p className="font-medium text-foreground mb-2">Include:</p>
                  <p>
                    Location esclusiva • DJ • Fotografo • Buffet completo • Torta
                    • Open bar analcolico • SIAE
                  </p>
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button variant="gold" className="flex-1" asChild>
                    <a href="tel:+393471811119" className="flex items-center justify-center gap-2">
                      <Phone className="w-4 h-4" />
                      Chiama Ora
                    </a>
                  </Button>
                  <Button variant="outline" className="flex-1" asChild>
                    <a
                      href="https://wa.me/393471811119?text=Ciao!%20Sono%20interessato%20all'offerta%20infrasettimanale%20Menu%207%20a%201590%E2%82%AC"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-4 h-4" />
                      WhatsApp
                    </a>
                  </Button>
                </div>

                {/* Disclaimer */}
                <p className="text-xs text-muted-foreground mt-4">
                  Offerta valida per eventi dal Lunedì al Giovedì. Soggetta a
                  disponibilità.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default PromoPopup;
