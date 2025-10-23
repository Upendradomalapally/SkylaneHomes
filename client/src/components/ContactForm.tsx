import { useState } from "react";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function ContactForm() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const emailBody = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0APhone: ${formData.phone}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
      const mailtoLink = `mailto:skylanehomes.sh@gmail.com?subject=Contact Form Submission from ${encodeURIComponent(formData.name)}&body=${emailBody}`;
      
      window.location.href = mailtoLink;
      
      toast({
        title: "Opening Email Client ✉️",
        description: "Please send the email from your email client to complete your message submission.",
        duration: 5000,
      });
      
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try calling us directly at +91 720-787-5252",
        variant: "destructive",
      });
    } finally {
      setTimeout(() => setIsSubmitting(false), 1000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.3 }}
      className="h-full"
    >
      <Card className="h-full p-8 md:p-10" data-testid="card-contact-form">
        <div className="mb-8">
          <h2 className="mb-3 text-4xl font-bold md:text-5xl" data-testid="heading-contact">
            Get in Touch
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="text-contact-tagline">
            Let's discuss your dream home
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mb-8 space-y-6" data-testid="form-contact">
          <div>
            <Label htmlFor="name" className="text-base">Name *</Label>
            <Input
              id="name"
              type="text"
              placeholder="Your full name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="mt-2"
              data-testid="input-name"
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-base">Email *</Label>
            <Input
              id="email"
              type="email"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="mt-2"
              data-testid="input-email"
            />
          </div>

          <div>
            <Label htmlFor="phone" className="text-base">Phone *</Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              required
              className="mt-2"
              data-testid="input-phone"
            />
          </div>

          <div>
            <Label htmlFor="message" className="text-base">Message *</Label>
            <Textarea
              id="message"
              placeholder="Tell us about your requirements..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              className="mt-2 min-h-[120px]"
              data-testid="input-message"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            disabled={isSubmitting}
            data-testid="button-submit-contact"
          >
            {isSubmitting ? (
              <>
                <span className="animate-pulse">Sending...</span>
              </>
            ) : (
              <>
                Send Message <Send className="ml-2 h-5 w-5" />
              </>
            )}
          </Button>
        </form>

        <div className="space-y-4 border-t pt-8">
          <div className="flex items-start gap-3" data-testid="contact-info-email">
            <Mail className="mt-1 h-5 w-5 text-primary" />
            <div>
              <p className="font-semibold">Email</p>
              <div className="space-y-1">
                <p className="text-muted-foreground">yourhome@skylanehomes.com</p>
                <p className="text-muted-foreground">skylanehomes.sh@gmail.com</p>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3" data-testid="contact-info-phone">
            <Phone className="mt-1 h-5 w-5 text-primary" />
            <div>
              <p className="font-semibold">Phone</p>
              <div className="space-y-1">
                <p className="text-muted-foreground">+91 720-787-5252</p>
                <p className="text-muted-foreground">+91 720-778-5252</p>
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3" data-testid="contact-info-address">
            <MapPin className="mt-1 h-5 w-5 text-primary" />
            <div>
              <p className="font-semibold">Visit Us</p>
              <a 
                href="https://maps.app.goo.gl/rebBH3VTEqJ9A4EM6?g_st=aw" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                HUDA COLONY, SHAMSHABAD,<br />
                RAJIV GANDHI INTERNATIONAL AIRPORT,<br />
                HYDERABAD
              </a>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
