import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Target, Eye, Users, Award } from "lucide-react";

export default function AboutUs() {
  const values = [
    {
      icon: Target,
      title: "Mission",
      description: "Disrupting the construction market by proving that top-class quality doesn't require top-tier investment."
    },
    {
      icon: Eye,
      title: "Vision",
      description: "Making luxury living accessible to everyone through innovative construction and smart planning."
    },
    {
      icon: Award,
      title: "Quality",
      description: "Premium materials, exceptional craftsmanship, and attention to detail in every apartment we build."
    },
    {
      icon: Users,
      title: "Community",
      description: "Building more than homes - creating vibrant communities where people thrive and connect."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.3 }}
      className="h-full"
    >
      <Card className="h-full p-8 md:p-10" data-testid="card-about-us">
        <div className="mb-8 border-l-4 border-primary pl-6">
          <h2 className="mb-3 text-4xl font-bold md:text-5xl" data-testid="heading-about-us">
            About Us
          </h2>
          <p className="text-lg text-muted-foreground" data-testid="text-about-tagline">
            Creating Homes, Cultivating Happiness
          </p>
        </div>
        
        <div className="mb-8">
          <p className="mb-4 text-lg leading-relaxed" data-testid="text-about-description">
            We are a passionate team of innovators on a mission to revolutionize the construction industry. 
            At Skylane Homes, we believe that everyone deserves to live in a premium, high-quality apartment 
            without paying exorbitant prices.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground" data-testid="text-about-philosophy">
            Through smart planning, efficient processes, and a commitment to excellence, we're proving to the 
            world that luxury and affordability can coexist. Our approach combines cutting-edge construction 
            techniques with cost-effective solutions, delivering homes that exceed expectations.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex gap-4"
              data-testid={`value-${value.title.toLowerCase()}`}
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-primary/10">
                <value.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="mb-1 text-xl font-semibold">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Card>
    </motion.div>
  );
}
