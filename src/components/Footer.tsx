import { Phone, Mail, MapPin, Facebook, Instagram } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-gradient-gold mb-4">
              747 Disco
            </h3>
            <p className="text-muted-foreground mb-4">
              La location esclusiva per feste ed eventi a Roma. Esperienze
              indimenticabili dal 1985.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/747disco"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5 text-foreground" />
              </a>
              <a
                href="https://instagram.com/747disco"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary/20 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5 text-foreground" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Link Rapidi</h4>
            <nav className="space-y-2">
              <a
                href="#eventi"
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                I Nostri Eventi
              </a>
              <a
                href="#location"
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                La Location
              </a>
              <a
                href="#recensioni"
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                Recensioni
              </a>
              <a
                href="#contatti"
                className="block text-muted-foreground hover:text-primary transition-colors"
              >
                Contattaci
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Contatti</h4>
            <div className="space-y-3">
              <a
                href="tel:+393471811119"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Phone className="w-4 h-4" />
                +39 347 181 1119
              </a>
              <a
                href="mailto:info@747disco.it"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Mail className="w-4 h-4" />
                info@747disco.it
              </a>
              <p className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1" />
                Viale J. F. Kennedy, 131
                <br />
                00043 Ciampino (RM)
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} 747 Disco. Tutti i diritti riservati. |{" "}
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>{" "}
            |{" "}
            <a href="#" className="hover:text-primary transition-colors">
              Cookie Policy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
