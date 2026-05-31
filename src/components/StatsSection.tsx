import { Award, Building2, Briefcase, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/lib/animations";
import { useCountUp } from "@/hooks/useCountUp";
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
  return <motion.div ref={ref} key={index} variants={fadeInUp} className="text-center group">
      <motion.div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50 mb-4 group-hover:shadow-lg group-hover:bg-card/60 group-hover:border-primary/30 transition-all duration-300" whileHover={{
      scale: 1.1,
      rotate: 5
    }} transition={{
      duration: 0.3
    }}>
        <Icon className="h-8 w-8 text-primary group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] transition-all" />
      </motion.div>
      <div className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text mb-2 bg-primary text-destructive-foreground">
        {count}{stat.suffix}
      </div>
      <div className="text-sm md:text-base text-muted-foreground group-hover:text-foreground transition-colors">
        {stat.label}
      </div>
    </motion.div>;
};
const StatsSection = () => {
  return <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div variants={staggerContainer} initial="initial" whileInView="animate" viewport={{
        once: true,
        margin: "-100px"
      }} className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => <StatCounter key={index} stat={stat} index={index} />)}
        </motion.div>
      </div>
    </section>;
};
export default StatsSection;