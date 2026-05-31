import { Card, CardContent } from "./ui/card";
import { Rocket, Cpu, MapPin, Target } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import whyPartnerImage from "@/assets/why-partner.jpg";

const reasons = [{
  icon: Rocket,
  title: "Future-Ready Mindset",
  description: "We help future-proof operations to stay ahead in a rapidly evolving financial landscape."
}, {
  icon: Cpu,
  title: "Banking + AI Expertise",
  description: "Combining deep financial services experience with practical AI/ML implementation."
}, {
  icon: MapPin,
  title: "Regional Alignment",
  description: "Regulation-ready, culturally aware solutions for North America and the Middle East."
}, {
  icon: Target,
  title: "End-to-End Delivery",
  description: "From strategy to execution, we stay hands-on and accountable."
}];

const WhyPartnerSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Image with Centered Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="relative mb-16 rounded-2xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary/10 blur-2xl -z-10" />
          <div className="relative h-[400px] md:h-[500px]">
            <img
              src={whyPartnerImage}
              alt="Professional team collaborating on digital transformation solutions"
              className="w-full h-full object-cover rounded-2xl"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-background/20 rounded-2xl" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-white drop-shadow-lg"
              >
                Why Partner With Us?
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg md:text-xl text-white/90 max-w-2xl drop-shadow-md"
              >
                We bring the expertise and commitment to transform your vision into reality
              </motion.p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="bg-card/60 backdrop-blur-xl border-border/50 hover:border-primary/40 hover:bg-card/80 transition-all duration-300 hover:shadow-lg group h-full">
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-primary/10 backdrop-blur-sm border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary/30 transition-all">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-secondary transition-colors">
                          {reason.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {reason.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyPartnerSection;
