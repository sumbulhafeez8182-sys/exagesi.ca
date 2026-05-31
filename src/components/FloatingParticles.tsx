import { motion } from "framer-motion";

const particles = [
  { size: 4, x: "10%", y: "20%", duration: 8, delay: 0, color: "bg-primary/40" },
  { size: 6, x: "20%", y: "60%", duration: 10, delay: 1, color: "bg-amber-400/30" },
  { size: 3, x: "30%", y: "30%", duration: 7, delay: 2, color: "bg-cyan-400/35" },
  { size: 5, x: "70%", y: "25%", duration: 9, delay: 0.5, color: "bg-primary/30" },
  { size: 4, x: "80%", y: "70%", duration: 11, delay: 1.5, color: "bg-amber-300/40" },
  { size: 7, x: "15%", y: "80%", duration: 8, delay: 3, color: "bg-cyan-300/30" },
  { size: 3, x: "85%", y: "40%", duration: 10, delay: 2.5, color: "bg-primary/35" },
  { size: 5, x: "50%", y: "15%", duration: 9, delay: 1, color: "bg-amber-400/35" },
  { size: 4, x: "60%", y: "85%", duration: 7, delay: 0, color: "bg-cyan-400/40" },
  { size: 6, x: "40%", y: "50%", duration: 12, delay: 2, color: "bg-primary/30" },
  { size: 5, x: "90%", y: "15%", duration: 9, delay: 1.5, color: "bg-amber-300/35" },
  { size: 4, x: "5%", y: "45%", duration: 11, delay: 2, color: "bg-cyan-300/40" },
];

const shapes = [
  { type: "circle", x: "25%", y: "35%", size: 80, duration: 15, delay: 0, color: "bg-primary/5" },
  { type: "ring", x: "75%", y: "55%", size: 60, duration: 18, delay: 2, color: "border-amber-400/20" },
  { type: "circle", x: "65%", y: "20%", size: 40, duration: 12, delay: 1, color: "bg-cyan-400/5" },
  { type: "ring", x: "35%", y: "75%", size: 50, duration: 20, delay: 3, color: "border-primary/20" },
  { type: "circle", x: "85%", y: "80%", size: 35, duration: 14, delay: 1.5, color: "bg-amber-400/5" },
];

const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Floating dots */}
      {particles.map((particle, index) => (
        <motion.div
          key={`particle-${index}`}
          className={`absolute rounded-full ${particle.color}`}
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.x,
            top: particle.y,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.8, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Animated shapes */}
      {shapes.map((shape, index) => (
        <motion.div
          key={`shape-${index}`}
          className={`absolute rounded-full ${
            shape.type === "circle"
              ? shape.color
              : `border ${shape.color}`
          }`}
          style={{
            width: shape.size,
            height: shape.size,
            left: shape.x,
            top: shape.y,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: shape.duration,
            delay: shape.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Glowing orbs - multi-colored */}
      <motion.div
        className="absolute w-32 h-32 rounded-full bg-gradient-radial from-primary/20 to-transparent blur-xl"
        style={{ left: "10%", top: "30%" }}
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-24 h-24 rounded-full bg-gradient-radial from-amber-400/15 to-transparent blur-xl"
        style={{ right: "15%", bottom: "35%" }}
        animate={{
          opacity: [0.2, 0.5, 0.2],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 8,
          delay: 2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute w-20 h-20 rounded-full bg-gradient-radial from-cyan-400/15 to-transparent blur-xl"
        style={{ left: "60%", top: "20%" }}
        animate={{
          opacity: [0.2, 0.4, 0.2],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 7,
          delay: 1,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};

export default FloatingParticles;
