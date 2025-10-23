import { Mail, Phone, Facebook, Twitter, Instagram, Linkedin, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import houseIcon from "@assets/house-icon.png";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Twitter, label: "Twitter", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" }
  ];

  return (
    <footer className="border-t bg-card" data-testid="footer">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <img 
                src={houseIcon} 
                alt="Skylane Homes Icon" 
                className="h-12 w-12 object-contain"
                style={{ 
                  filter: 'brightness(1.1) contrast(1.2)',
                  mixBlendMode: 'multiply' 
                }}
              />
              <h3 className="text-xl font-bold">Skylane Homes</h3>
            </div>
            <p className="mb-6 text-muted-foreground">
              Building luxury apartments at affordable prices, disrupting the construction market with innovation and quality.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => (
                <Button
                  key={social.label}
                  size="icon"
                  variant="ghost"
                  asChild
                  data-testid={`button-social-${social.label.toLowerCase()}`}
                >
                  <a href={social.href} aria-label={social.label}>
                    <social.icon className="h-5 w-5" />
                  </a>
                </Button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#home" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">
                  About Us
                </a>
              </li>
              <li>
                <a href="#latitude-17" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-projects">
                  Our Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-contact">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2" data-testid="footer-email">
                <Mail className="mt-1 h-5 w-5 text-primary" />
                <div className="space-y-1">
                  <span className="text-muted-foreground">info@skylanehomes.com</span>
                  <br />
                  <span className="text-muted-foreground">skylanehomes.sh@gmail.com</span>
                </div>
              </li>
              <li className="flex items-start gap-2" data-testid="footer-phone">
                <Phone className="mt-1 h-5 w-5 text-primary" />
                <div className="space-y-1">
                  <span className="text-muted-foreground">+91 720-787-5252</span>
                  <br />
                  <span className="text-muted-foreground">+91 720-778-5252</span>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Our Mission</h4>
            <p className="text-muted-foreground">
              To make luxury living accessible to everyone through smart construction and innovative design.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-muted-foreground">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-center sm:gap-4">
            <p data-testid="text-copyright">
              © {currentYear} Skylane Homes. All rights reserved.
            </p>
            <span className="hidden sm:inline">•</span>
            <p className="flex items-center gap-1.5" data-testid="text-designer">
              Designed with <Heart className="h-4 w-4 fill-red-500 text-red-500" /> by Upendra Domalapally
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
