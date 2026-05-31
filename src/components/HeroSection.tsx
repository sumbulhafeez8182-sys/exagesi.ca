import { Button } from "./ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Award, Building2, Briefcase, Globe } from "lucide-react";

import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import AnimatedBackground from "./AnimatedBackground";
import ThreeParticles from "./ThreeParticles";
import { useCountUp } from "@/hooks/useCountUp";
import { useRef, useEffect, useState, Suspense } from "react";
import heroAnalyticsBg from "@/assets/hero-analytics-bg.png";

const stats = [{
  icon: Award,
  value: 10,
  suffix: "+",
  label: "Years of Experience"
}, {
  icon: Building2,
  value: 25,
  suffix: "+",
  label: "Banking & Financial Clients"
}, {
  icon: Briefcase,
  value: 150,
  suffix: "+",
  label: "Successful Projects Delivered"
}, {
  icon: Globe,
  value: 12,
  suffix: "",
  label: "Key Regions Served Globally"
}];

const StatCounter = ({
  stat,
  index
}: {
  stat: typeof stats[0];
  index: number;
}) => {
  const Icon = stat.icon;
  const {
    count,
    ref
  } = useCountUp({
    end: stat.value,
    duration: 2
  });
  return (
    <motion.div ref={ref} key={index} variants={fadeInUp} className="text-center group">
      <motion.div 
        className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-card/40 backdrop-blur-xl border border-border/50 mb-3 group-hover:shadow-lg group-hover:bg-card/60 group-hover:border-primary/30 transition-all duration-300" 
        whileHover={{
          scale: 1.1,
          rotate: 5
        }} 
        transition={{
          duration: 0.3
        }}
      >
        <Icon className="h-6 w-6 text-primary group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] transition-all" />
      </motion.div>
      <div className="text-3xl md:text-4xl font-bold bg-gradient-primary bg-clip-text mb-1 text-primary">
        {count}{stat.suffix}
      </div>
      <div className="text-xs md:text-sm text-muted-foreground group-hover:text-foreground transition-colors">
        {stat.label}
      </div>
    </motion.div>
  );
};

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Smooth spring physics for mouse movement
  const springConfig = { damping: 25, stiffness: 150 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Transform mouse position to movement values
  const backgroundMoveX = useTransform(smoothMouseX, [-0.5, 0.5], [15, -15]);
  const backgroundMoveY = useTransform(smoothMouseY, [-0.5, 0.5], [15, -15]);
  const contentMoveX = useTransform(smoothMouseX, [-0.5, 0.5], [-8, 8]);
  const contentMoveY = useTransform(smoothMouseY, [-0.5, 0.5], [-8, 8]);
  const glowX = useTransform(smoothMouseX, [-0.5, 0.5], ["-20%", "120%"]);
  const glowY = useTransform(smoothMouseY, [-0.5, 0.5], ["-20%", "120%"]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    const section = sectionRef.current;
    section?.addEventListener("mousemove", handleMouseMove);
    return () => section?.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Parallax transforms
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const backgroundScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5], [0.4, 0.8]);


  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y: backgroundY, scale: backgroundScale }}
      >
        <img 
          src={heroAnalyticsBg} 
          alt="" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Mouse-following glow effect */}
      <motion.div 
        className="absolute w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] pointer-events-none z-[1]"
        style={{ left: glowX, top: glowY, x: "-50%", y: "-50%" }}
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a]/60 via-[#0a0a0a]/50 to-[#0a0a0a]/80 z-[2]" />

      {/* Animated background graphics overlay */}
      <div className="z-[3]">
        <AnimatedBackground />
      </div>
      
      {/* 3D Particle System */}
      <Suspense fallback={null}>
        <div className="z-[4]">
          <ThreeParticles />
        </div>
      </Suspense>
      <motion.div 
        className="container mx-auto px-6 relative z-10" 
        variants={staggerContainer} 
        initial="initial" 
        animate="animate"
        style={{ y: contentY, opacity: contentOpacity, x: contentMoveX }}
      >
        <motion.div className="max-w-4xl mx-auto text-center pt-16" style={{ y: contentMoveY }}>
          {/* Professional badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-950/40 to-slate-900/40 backdrop-blur-md border border-blue-500/20 mb-8 shadow-lg shadow-blue-500/5"
          >
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shadow-lg shadow-blue-400/50" />
            <span className="text-sm font-medium text-blue-100/80 tracking-wide uppercase">Trusted by Leading Financial Institutions</span>
          </motion.div>
          
          {/* Bold professional headline */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight text-white"
          >
            The Partner for Modern Banking
          </motion.h1>
          
          {/* Professional description with enhanced readability */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-lg text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            We don't just advise on the path forward; we build the road and drive you to the destination. 
            We are the partner that bridges the gap between strategy and execution. Whether you need 
            high-level consulting or practical, hands-on implementation, we combine strategic foresight 
            with battle-tested engineering to modernize your infrastructure.
          </motion.p>
          
          {/* Enterprise CTA buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Link to="/services">
              <Button size="lg" className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold text-base px-8 h-13 shadow-xl shadow-blue-500/25 transition-all duration-300 border-0 group">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-slate-500/30 bg-slate-900/50 backdrop-blur-sm hover:bg-slate-800/60 hover:border-blue-400/40 text-white font-semibold text-base px-8 h-13 transition-all duration-300 group">
                Talk to an Expert
                <ArrowRight className="ml-2 h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
              </Button>
            </Link>
          </motion.div>

          {/* Stats Section */}
          
        </motion.div>
      </motion.div>
      
      {/* Animated scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.6 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <motion.div
            className="w-1 h-2 rounded-full bg-primary"
            animate={{ y: [0, 8, 0], opacity: [1, 0.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
      
      {/* Bottom fade gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
    </section>
  );
};

export default HeroSection;
