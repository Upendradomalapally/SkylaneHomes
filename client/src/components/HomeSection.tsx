import AboutUs from "./AboutUs";
import ContactForm from "./ContactForm";

export default function HomeSection() {
  return (
    <section id="home" className="py-20 md:py-32" data-testid="section-home">
      <div className="container mx-auto px-4">
        <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
          <div id="about">
            <AboutUs />
          </div>
          <div id="contact">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
