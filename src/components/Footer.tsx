import { Instagram, Phone, MessageCircle } from "lucide-react";

const Footer = () => {
  const whatsappLink = "https://wa.me/918801448454?text=Hey%2C%20can%20I%20know%20more%20about%20coaching%20and%20fees%3F";
  const instagramLink = "https://www.instagram.com/prokickarena/?hl=en";

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-xl">PK</span>
                </div>
                <div>
                  <h3 className="font-bold text-xl">Pro Kick Arena</h3>
                  <p className="text-sm text-background/70">Football Club</p>
                </div>
              </div>
              <p className="text-background/80 mb-4">
                AIFF Registered Football Club offering grassroots level coaching for kids and adults in Hyderabad.
              </p>
              <div className="flex space-x-4">
                <a
                  href={instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary transition-colors flex items-center justify-center"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary transition-colors flex items-center justify-center"
                  aria-label="WhatsApp"
                >
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#home" className="text-background/80 hover:text-primary transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-background/80 hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#programs" className="text-background/80 hover:text-primary transition-colors">
                    Programs
                  </a>
                </li>
                <li>
                  <a href="#coaches" className="text-background/80 hover:text-primary transition-colors">
                    Coaches
                  </a>
                </li>
                <li>
                  <a href="#branches" className="text-background/80 hover:text-primary transition-colors">
                    Branches
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-background/80 hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-lg mb-4">Contact</h4>
              <ul className="space-y-3 text-background/80">
                <li className="flex items-center space-x-2">
                  <Phone size={16} />
                  <a 
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors cursor-pointer"
                  >
                    8801448454
                  </a>
                </li>
                <li className="flex items-center space-x-2">
                  <Phone size={16} />
                  <a 
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors cursor-pointer"
                  >
                    9491226415
                  </a>
                </li>
                <li className="flex items-center space-x-2">
                  <Instagram size={16} />
                  <a 
                    href={instagramLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary transition-colors cursor-pointer"
                  >
                    @prokickarena
                  </a>
                </li>
              </ul>
              <div className="mt-4">
                <p className="text-sm text-background/80">Training Hours:</p>
                <p className="text-sm font-semibold text-primary">5:30 AM – 7:00 AM</p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-background/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-background/80 text-sm">
              © 2025 Pro Kick Arena Football Club. All rights reserved.
            </p>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <p className="text-background/80 text-sm">
                In partnership with <span className="text-primary font-semibold">Proten Sports</span>
              </p>
              <p className="text-background/80 text-sm">
                Developed by{" "}
                <a
                  href="https://asn-technologies.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors font-semibold"
                >
                  ASN Technologies
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
