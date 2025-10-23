import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import logoImage from "@assets/logo-transparent.png";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Latitude 17°", id: "latitude-17" },
    { label: "Contact", id: "contact" }
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn(
          "fixed top-0 z-50 w-full transition-all duration-300",
          isScrolled 
            ? "border-b bg-background/95 backdrop-blur-md shadow-sm" 
            : "bg-transparent"
        )}
        data-testid="navigation"
      >
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between md:h-20">
            <button 
              onClick={() => scrollToSection("home")}
              className="flex items-center gap-3 hover-elevate rounded-md px-3 py-2 transition-all duration-300"
              data-testid="button-logo"
            >
              <img 
                src={logoImage} 
                alt="Skylane Homes Logo" 
                className={cn(
                  "h-12 w-auto object-contain transition-all md:h-14",
                  isScrolled ? "brightness-100 drop-shadow-md" : "brightness-110 drop-shadow-[0_2px_10px_rgba(96,165,250,0.5)]"
                )}
              />
              <span className={cn(
                "text-xl font-bold transition-all duration-300",
                isScrolled 
                  ? "bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent" 
                  : "bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent drop-shadow-[0_2px_10px_rgba(251,191,36,0.4)]"
              )}>
                Skylane Homes
              </span>
            </button>

            <div className="hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={cn(
                    "text-base font-medium transition-colors hover:text-primary",
                    isScrolled ? "text-foreground" : "text-white"
                  )}
                  data-testid={`link-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? (
                <X className={cn("h-6 w-6", isScrolled ? "text-foreground" : "text-white")} />
              ) : (
                <Menu className={cn("h-6 w-6", isScrolled ? "text-foreground" : "text-white")} />
              )}
            </Button>
          </div>
        </div>
      </motion.nav>

      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed left-0 right-0 top-16 z-40 border-b bg-background/95 backdrop-blur-md md:hidden"
          data-testid="mobile-menu"
        >
          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="text-left text-lg font-medium hover:text-primary transition-colors"
                  data-testid={`mobile-link-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}
