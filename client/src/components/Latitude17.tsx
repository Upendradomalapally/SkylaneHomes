import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Building2, Home as HomeIcon, Sparkles, Plane, Scale, ShoppingBag } from "lucide-react";
import buildingImage from "@assets/latitude17-building.jpeg";
import interiorImage from "@assets/generated_images/Luxury_apartment_interior_living_325e7dde.png";
import amenitiesImage from "@assets/generated_images/Premium_apartment_amenities_showcase_076d3d8d.png";
import bedroomImage from "@assets/generated_images/Luxury_apartment_bedroom_interior_df3da1d1.png";

export default function Latitude17() {
  const features = [
    { icon: Building2, label: "Modern Architecture", value: "Contemporary Design" },
    { icon: HomeIcon, label: "Unit Types", value: "2, 3 & 4 BHK" },
    { icon: MapPin, label: "Location", value: "17° Coordinate" },
    { icon: Sparkles, label: "Premium Amenities", value: "World-Class Facilities" }
  ];

  const amenities = [
    "Fully-Equipped Gymnasium",
    "Indoor Play Area / Party Hall",
    "Totlot / Kids Play Area",
    "Bio Environment",
    "Landscaped Park",
    "Elevator / Lift Access",
    "24/7 CCTV Surveillance",
    "Power Backup for Uninterrupted Electricity",
    "Open Terrace Yoga Studio",
    "Reserved Parking for Residents & Guests"
  ];

  const locationHighlights = [
    { label: "Airport", distance: "Within 7 kms" },
    { label: "Upcoming State High Court", distance: "Within 5 kms" },
    { label: "Shopping Mall", distance: "Within 5 kms" }
  ];

  return (
    <section id="latitude-17" className="py-20 md:py-32" data-testid="section-latitude17">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-16 text-center"
        >
          <Badge className="mb-4 text-sm" data-testid="badge-featured">Featured Project</Badge>
          <h2 className="mb-4 font-mono text-6xl font-bold md:text-7xl lg:text-8xl" data-testid="heading-latitude17">
            Latitude 17°
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:text-xl" data-testid="text-latitude17-description">
            Where coordinates meet luxury. Our flagship project redefining premium living 
            at the exact 17° latitude coordinate.
          </p>
        </motion.div>

        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 text-center hover-elevate" data-testid={`feature-${feature.label.toLowerCase().replace(/ /g, '-')}`}>
                <feature.icon className="mx-auto mb-4 h-10 w-10 text-primary" />
                <h3 className="mb-2 text-xl font-semibold">{feature.label}</h3>
                <p className="text-muted-foreground">{feature.value}</p>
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
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Card className="p-8 md:p-12" data-testid="card-amenities">
            <h3 className="mb-8 text-3xl font-bold md:text-4xl">World-Class Amenities</h3>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {amenities.map((amenity, index) => (
                <motion.div
                  key={amenity}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-3"
                  data-testid={`amenity-${index}`}
                >
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-primary" />
                  <span className="text-base font-medium text-foreground">{amenity}</span>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8"
        >
          <Card className="p-8 md:p-12" data-testid="card-location">
            <h3 className="mb-8 text-3xl font-bold md:text-4xl">Prime Location</h3>
            <div className="grid gap-6 md:grid-cols-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
                data-testid="location-airport"
              >
                <div className="rounded-full bg-primary/10 p-3">
                  <Plane className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="mb-1 text-xl font-semibold">Airport</h4>
                  <p className="text-muted-foreground">Within 7 kms</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
                data-testid="location-court"
              >
                <div className="rounded-full bg-primary/10 p-3">
                  <Scale className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="mb-1 text-xl font-semibold">Upcoming State High Court</h4>
                  <p className="text-muted-foreground">Within 5 kms</p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="flex items-start gap-4"
                data-testid="location-mall"
              >
                <div className="rounded-full bg-primary/10 p-3">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="mb-1 text-xl font-semibold">Shopping Mall</h4>
                  <p className="text-muted-foreground">Within 5 kms</p>
                </div>
              </motion.div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
