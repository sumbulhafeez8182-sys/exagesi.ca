import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingBackButton from "@/components/FloatingBackButton";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { servicesData } from "@/data/servicesData";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import ThreeParticles from "@/components/ThreeParticles";
import { Suspense } from "react";

const Services = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Header />
      <FloatingBackButton />
      
      {/* Stars Background */}
      <Suspense fallback={null}>
        <div className="fixed inset-0 pointer-events-none">
          <ThreeParticles />
        </div>
      </Suspense>
      
      <main className="pt-32 pb-24 relative z-10">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link to="/" className="inline-flex items-center gap-2 text-white hover:text-white/80 transition-colors mb-8">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
              Our Services
            </h1>
            <p className="text-lg text-white/80 max-w-3xl mx-auto">
              Comprehensive solutions designed to transform financial institutions for the digital age. 
              From strategy to execution, we deliver excellence across every dimension of banking technology.
            </p>
          </motion.div>
          
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
          >
            {servicesData.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={index} 
                  variants={fadeInUp}
                  whileHover={{ 
                    scale: 1.02,
                    y: -4,
                  }}
                  transition={{ 
                    type: "spring",
                    stiffness: 300,
                    damping: 20
                  }}
                >
                  <Link to={`/services/${service.slug}`}>
                    <Card className="bg-card/60 backdrop-blur-xl border-border/50 hover:border-primary/50 hover:bg-card/90 transition-all duration-500 hover:shadow-[0_25px_60px_rgba(59,130,246,0.4)] group cursor-pointer overflow-hidden relative h-full">
                      {/* Animated border glow */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-lg overflow-hidden">
                        <div className="absolute inset-[-2px] bg-gradient-to-r from-primary/50 via-primary/30 to-primary/50 blur-sm animate-pulse" />
                      </div>
                      
                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/25 via-primary/15 to-transparent" />
                      </div>
                      
                      <div className="flex flex-col h-full">
                        {/* Image Section */}
                        <div className="relative h-48 overflow-hidden">
                          <motion.img 
                            src={service.image}
                            alt={service.title}
                            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent group-hover:via-card/30 transition-all duration-500" />
                          
                          {/* Animated Icon Overlay */}
                          <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.05 }}
                            whileHover={{ scale: 1.15, rotate: 8 }}
                            className="absolute top-4 right-4 w-12 h-12 rounded-xl bg-primary/20 backdrop-blur-md border border-primary/30 flex items-center justify-center group-hover:bg-primary/30 group-hover:border-primary/50 transition-all duration-300"
                          >
                            <Icon className="h-6 w-6 text-primary group-hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.9)] transition-all duration-300" />
                          </motion.div>
                        </div>
                      
                        {/* Content Section */}
                        <CardContent className="p-6 flex flex-col flex-1 relative z-20">
                          <div className="mb-3">
                            <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-primary transition-all duration-300 flex items-center gap-2 group-hover:drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]">
                              {service.title}
                              <motion.span
                                initial={{ x: 0, opacity: 0 }}
                                whileHover={{ x: 4 }}
                                className="inline-block"
                              >
                                <ArrowRight className="h-5 w-5 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-2" />
                              </motion.span>
                            </h3>
                            <p className="text-sm text-white/70 font-medium group-hover:text-primary/90 transition-all duration-300">
                              {service.description}
                            </p>
                          </div>
                          <p className="text-white/60 leading-relaxed group-hover:text-white/90 transition-all duration-300 text-sm line-clamp-4">
                            {service.fullDescription}
                          </p>
                        </CardContent>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Services;
