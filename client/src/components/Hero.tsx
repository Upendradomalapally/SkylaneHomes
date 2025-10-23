import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Home, Sparkles } from "lucide-react";
import heroImage from "@assets/latitude17-building.jpeg";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center md:bg-fixed"
        style={{ 
          backgroundImage: `url(${heroImage})`,
          backgroundPosition: 'center center',
          backgroundSize: 'cover'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-black/50 via-slate-900/60 to-black/70" />
      
      <motion.div 
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-amber-900/20 via-transparent to-orange-900/10" />
      </motion.div>
      
      <div className="relative z-10 flex h-full items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="max-w-6xl text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ 
              duration: 1, 
              delay: 0.2,
              type: "spring",
              stiffness: 100
            }}
            className="mb-8 flex items-center justify-center gap-3"
          >
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0],
                y: [0, -5, 0]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                repeatDelay: 2,
                ease: "easeInOut"
              }}
            >
              <Home className="h-10 w-10 text-amber-400 drop-shadow-[0_0_15px_rgba(251,191,36,0.8)]" />
            </motion.div>
            <motion.h3 
              className="bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-3xl font-bold text-transparent drop-shadow-[0_2px_10px_rgba(251,191,36,0.4)] md:text-4xl"
              animate={{ 
                backgroundPosition: ['0%', '100%', '0%']
              }}
              transition={{ 
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
              style={{ 
                backgroundSize: '200% auto'
              }}
            >
              Skylane Homes
            </motion.h3>
          </motion.div>
          
          <div className="mb-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mb-4"
            >
              <motion.h1 
                className="text-6xl font-bold leading-tight text-white md:text-8xl lg:text-9xl"
                initial={{ letterSpacing: '-0.05em' }}
                animate={{ letterSpacing: '0em' }}
                transition={{ duration: 1, delay: 0.6 }}
              >
                Luxury Living,
              </motion.h1>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ 
                duration: 1.2,
                delay: 0.9,
                type: "spring",
                stiffness: 60
              }}
            >
              <motion.h2 
                className="inline-block bg-gradient-to-r from-amber-500 via-orange-400 to-amber-600 bg-clip-text text-6xl font-bold leading-tight text-transparent md:text-8xl lg:text-9xl"
                animate={{ 
                  backgroundPosition: ['0%', '100%', '0%']
                }}
                transition={{ 
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear"
                }}
                style={{ 
                  backgroundSize: '200% auto',
                  filter: 'drop-shadow(0 4px 20px rgba(251,146,60,0.5))'
                }}
              >
                Affordable Dreams
              </motion.h2>
            </motion.div>
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="mx-auto mb-12 max-w-3xl text-xl leading-relaxed text-white/90 md:text-2xl"
          >
            Experience premium quality apartments at prices that don't break the bank. 
            We're disrupting construction with innovation and excellence.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.6 }}
            className="flex flex-wrap items-center justify-center gap-5"
          >
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                className="group relative overflow-hidden bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-6 text-lg font-semibold text-white shadow-[0_8px_30px_rgba(251,146,60,0.4)] transition-all duration-300 hover:from-amber-600 hover:to-orange-600 hover:shadow-[0_12px_40px_rgba(251,146,60,0.6)]"
                onClick={() => scrollToSection("latitude-17")}
                data-testid="button-explore-project"
              >
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-yellow-400/20 to-yellow-400/0"
                  animate={{ 
                    x: ['-100%', '100%']
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 1
                  }}
                />
                <span className="relative flex items-center gap-2">
                  Explore Latitude 17° 
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/40 bg-white/5 px-8 py-6 text-lg font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-white/60 hover:bg-white/10"
                onClick={() => scrollToSection("contact")}
                data-testid="button-contact-us"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Contact Us
              </Button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
