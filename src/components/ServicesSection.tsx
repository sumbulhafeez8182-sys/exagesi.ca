import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { servicesData } from "@/data/servicesData";
import ThreeParticles from "./ThreeParticles";
import { Suspense } from "react";

const ServicesSection = () => {
  return <section className="py-24 relative bg-[#0a0a0a]">
      {/* Stars Background */}
      <Suspense fallback={null}>
        <ThreeParticles />
      </Suspense>
      
      {/* Section Header */}
      <div className="relative mb-16">
        <div className="container mx-auto px-6 py-20">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          margin: "-100px"
        }} transition={{
          duration: 0.6
        }} className="text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-primary bg-clip-text text-destructive-foreground">
                Comprehensive Service Portfolio
              </span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              End-to-end solutions designed for the modern financial institution
            </p>
          </motion.div>
        </div>
      </div>
      
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {servicesData.map((service, index) => {
          const Icon = service.icon;
          // Varied entrance directions based on position
          const row = Math.floor(index / 3);
          const col = index % 3;
          const xOffset = col === 0 ? -60 : col === 2 ? 60 : 0;
          const yOffset = 40;
          const rotateStart = col === 0 ? -8 : col === 2 ? 8 : 0;
          return <motion.div key={index} initial={{
            opacity: 0,
            x: xOffset,
            y: yOffset,
            rotate: rotateStart,
            scale: 0.9
          }} whileInView={{
            opacity: 1,
            x: 0,
            y: 0,
            rotate: 0,
            scale: 1
          }} viewport={{
            once: true,
            amount: 0.3
          }} transition={{
            duration: 0.7,
            delay: index * 0.1,
            ease: [0.25, 0.46, 0.45, 0.94]
          }} whileHover={{
            scale: 1.02
          }}>
                <Link to={`/services/${service.slug}`}>
                  <motion.div whileHover={{
                rotateY: 5,
                rotateX: -5
              }} transition={{
                duration: 0.3,
                ease: "easeOut"
              }} style={{
                transformStyle: "preserve-3d",
                perspective: 1000
              }}>
                    <Card className="bg-card/60 backdrop-blur-xl border-border/50 hover:border-primary/40 hover:bg-card/80 transition-all duration-300 hover:shadow-[0_20px_50px_rgba(59,130,246,0.3)] group h-[280px] cursor-pointer overflow-hidden relative flex flex-col">
                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent animate-pulse" />
                      </div>
                      
                      {/* Service Image with Parallax Effect */}
                      <div className="relative h-40 overflow-hidden">
                        <motion.img src={service.image} alt={service.title} className="w-full h-full object-cover" whileHover={{
                      scale: 1.1
                    }} transition={{
                      duration: 0.4
                    }} />
                        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/70 to-transparent" />
                        
                        {/* Icon Badge */}
                        <motion.div className="absolute top-3 left-3 w-10 h-10 rounded-lg bg-primary/20 backdrop-blur-md border border-primary/30 flex items-center justify-center" whileHover={{
                      scale: 1.1,
                      rotate: 5
                    }} transition={{
                      duration: 0.2
                    }}>
                          <Icon className="h-5 w-5 text-primary group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
                        </motion.div>
                      </div>
                    
                      <CardContent className="p-6">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold mb-2 text-foreground group-hover:text-primary transition-colors group-hover:drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">
                            {service.title}
                          </h3>
                          <p className="text-sm text-muted-foreground group-hover:text-foreground transition-colors line-clamp-3">
                            {service.description}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </Link>
              </motion.div>;
        })}
        </div>
        
        <motion.div initial={{
        opacity: 0
      }} whileInView={{
        opacity: 1
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6,
        delay: 0.3
      }} className="text-center">
          <Link to="/services">
            <Button size="lg" variant="outline" className="border-border/50 bg-card/40 backdrop-blur-md hover:bg-card/60 hover:border-primary/50">
              View All Services
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>;
};
export default ServicesSection;