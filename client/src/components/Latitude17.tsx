import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building2, Home as HomeIcon, Sparkles, Plane, Scale, ShoppingBag } from "lucide-react";
import buildingImage from "@assets/latitude17-building.jpeg";
import interiorImage from "@assets/stock_images/modern_luxury_apartm_26101b5c.jpg";
import amenitiesImage from "@assets/stock_images/modern_luxury_apartm_a03d2b68.jpg";
import bedroomImage from "@assets/stock_images/luxury_apartment_bed_dec761f3.jpg";

export default function Latitude17() {
  const features = [
    { icon: Building2, label: "Modern Architecture", value: "Contemporary Design" },
    { icon: HomeIcon, label: "Unit Types", value: "2 BHK" },
    { icon: MapPin, label: "Location", value: "17° Coordinate" },
    { icon: Sparkles, label: "Premium Amenities", value: "World-Class Facilities" }
  ];

  const amenities = [
    "Gym",
    "Indoor Play Area / Party Hall",
    "Totlot / Kids Play Area",
    "Bio Environment",
    "Landscaped Park (Opposite)",
    "Elevator / Lift Access",
    "24/7 CCTV Surveillance",
    "Power Backup for Common Areas",
    "Open Terrace Yoga Studio",
    "Reserved Parking for Residents"
  ];

  const locationHighlights = [
    { label: "International Airport", distance: "Within 7 kms" },
    { label: "Upcoming State High Court", distance: "Within 5 kms" },
    { label: "Shopping Mall", distance: "Within 5 kms" }
  ];

  return (
    <section id="latitude-17" className="py-20 md:py-32" data-testid="section-latitude17">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-20 text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-6 bg-primary/10 px-6 py-2 text-sm font-semibold text-primary hover:bg-primary/20" data-testid="badge-featured">
              ✨ Featured Project
            </Badge>
          </motion.div>
          
          <motion.h2 
            className="mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text font-mono text-6xl font-bold text-transparent md:text-7xl lg:text-8xl" 
            data-testid="heading-latitude17"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            viewport={{ once: true }}
            animate={{ 
              backgroundPosition: ['0%', '100%', '0%']
            }}
            style={{ 
              backgroundSize: '200% auto'
            }}
          >
            Latitude 17°
          </motion.h2>
          
          <motion.p 
            className="mx-auto max-w-3xl text-xl leading-relaxed text-muted-foreground md:text-2xl" 
            data-testid="text-latitude17-description"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Where coordinates meet luxury. Our flagship project redefining premium living 
            at the exact 17° latitude coordinate.
          </motion.p>
        </motion.div>

        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ 
                duration: 0.6, 
                delay: index * 0.1,
                type: "spring",
                stiffness: 100 
              }}
              viewport={{ once: true }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <Card className="group relative overflow-hidden border-2 border-border p-8 text-center shadow-lg transition-all duration-300 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10" data-testid={`feature-${feature.label.toLowerCase().replace(/ /g, '-')}`}>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <feature.icon className="relative mx-auto mb-4 h-12 w-12 text-primary" />
                </motion.div>
                <h3 className="relative mb-2 text-xl font-semibold">{feature.label}</h3>
                <p className="relative text-muted-foreground">{feature.value}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-lg mb-6"
            data-testid="image-building"
          >
            <img 
              src={buildingImage} 
              alt="Latitude 17° Apartment Building" 
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </motion.div>
          
          <div className="grid gap-6 md:grid-cols-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-lg"
              data-testid="image-interior"
            >
              <img 
                src={interiorImage} 
                alt="Luxury apartment interior" 
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-lg"
              data-testid="image-amenities"
            >
              <img 
                src={amenitiesImage} 
                alt="Premium amenities" 
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-lg"
              data-testid="image-bedroom"
            >
              <img 
                src={bedroomImage} 
                alt="Luxury bedroom" 
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="border-2 border-border bg-gradient-to-br from-background via-background to-primary/5 p-8 shadow-xl md:p-12" data-testid="card-amenities">
            <motion.h3 
              className="mb-8 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-3xl font-bold text-transparent md:text-4xl"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              World-Class Amenities
            </motion.h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {amenities.map((amenity, index) => (
                <motion.div
                  key={amenity}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: index * 0.05,
                    type: "spring",
                    stiffness: 100
                  }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5, transition: { duration: 0.2 } }}
                  className="group flex items-center gap-3 rounded-lg p-3 transition-all hover:bg-primary/5"
                  data-testid={`amenity-${index}`}
                >
                  <motion.div 
                    className="h-3 w-3 flex-shrink-0 rounded-full bg-primary shadow-md shadow-primary/30"
                    whileHover={{ scale: 1.3 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  />
                  <span className="text-base font-medium text-foreground transition-colors group-hover:text-primary">{amenity}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8"
        >
          <Card className="border-2 border-border bg-gradient-to-br from-background via-background to-accent/5 p-8 shadow-xl md:p-12" data-testid="card-location">
            <motion.h3 
              className="mb-8 bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-3xl font-bold text-transparent md:text-4xl"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              Prime Location
            </motion.h3>
            <div className="grid gap-8 md:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group flex items-start gap-4 rounded-xl border-2 border-transparent p-4 transition-all hover:border-primary/20 hover:bg-primary/5 hover:shadow-lg"
                data-testid="location-airport"
              >
                <motion.div 
                  className="rounded-full bg-gradient-to-br from-primary to-primary/70 p-4 shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Plane className="h-7 w-7 text-white" />
                </motion.div>
                <div>
                  <h4 className="mb-2 text-xl font-semibold transition-colors group-hover:text-primary">International Airport</h4>
                  <p className="text-lg text-muted-foreground">Within 7 kms</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group flex items-start gap-4 rounded-xl border-2 border-transparent p-4 transition-all hover:border-accent/20 hover:bg-accent/5 hover:shadow-lg"
                data-testid="location-court"
              >
                <motion.div 
                  className="rounded-full bg-gradient-to-br from-accent to-accent/70 p-4 shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Scale className="h-7 w-7 text-white" />
                </motion.div>
                <div>
                  <h4 className="mb-2 text-xl font-semibold transition-colors group-hover:text-accent">Upcoming State High Court</h4>
                  <p className="text-lg text-muted-foreground">Within 5 kms</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 100 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="group flex items-start gap-4 rounded-xl border-2 border-transparent p-4 transition-all hover:border-primary/20 hover:bg-primary/5 hover:shadow-lg"
                data-testid="location-mall"
              >
                <motion.div 
                  className="rounded-full bg-gradient-to-br from-primary to-primary/70 p-4 shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <ShoppingBag className="h-7 w-7 text-white" />
                </motion.div>
                <div>
                  <h4 className="mb-2 text-xl font-semibold transition-colors group-hover:text-primary">Shopping Mall</h4>
                  <p className="text-lg text-muted-foreground">Within 5 kms</p>
                </div>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
