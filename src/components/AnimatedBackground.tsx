import { motion } from "framer-motion";

const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary/30" />
          </pattern>
          <linearGradient id="fadeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="30%" stopColor="white" stopOpacity="1" />
            <stop offset="70%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="fadeMask">
            <rect width="100%" height="100%" fill="url(#fadeGradient)" />
          </mask>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" mask="url(#fadeMask)" />
      </svg>

      {/* Animated circuit lines */}
      <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <motion.path
          d="M 0 300 Q 200 250 400 300 T 800 280 T 1200 320 T 1600 280 T 2000 300"
          stroke="url(#lineGradient1)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 0.6, 0.6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M 0 500 Q 300 450 600 500 T 1000 480 T 1400 520 T 1800 480"
          stroke="url(#lineGradient2)"
          strokeWidth="1"
          fill="none"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 0.5, 0.5, 0] }}
          transition={{ duration: 5, delay: 1, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M 200 100 L 200 200 L 400 200 L 400 400 L 600 400"
          stroke="url(#lineGradient3)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 0.7, 0.7, 0] }}
          transition={{ duration: 3, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.path
          d="M 1400 150 L 1400 300 L 1200 300 L 1200 500 L 1000 500"
          stroke="url(#lineGradient1)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: [0, 0.6, 0.6, 0] }}
          transition={{ duration: 3.5, delay: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <defs>
          <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
            <stop offset="50%" stopColor="#06b6d4" stopOpacity="1" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="lineGradient3" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0" />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>

      {/* Floating hexagons */}
      {[
        { x: "15%", y: "25%", size: 60, delay: 0, duration: 12 },
        { x: "80%", y: "35%", size: 45, delay: 2, duration: 15 },
        { x: "25%", y: "70%", size: 50, delay: 1, duration: 10 },
        { x: "70%", y: "75%", size: 40, delay: 3, duration: 14 },
        { x: "50%", y: "20%", size: 35, delay: 1.5, duration: 11 },
      ].map((hex, index) => (
        <motion.div
          key={`hex-${index}`}
          className="absolute"
          style={{ left: hex.x, top: hex.y }}
          animate={{
            y: [0, -20, 0],
            rotate: [0, 60, 0],
            opacity: [0.15, 0.3, 0.15],
          }}
          transition={{
            duration: hex.duration,
            delay: hex.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <svg width={hex.size} height={hex.size} viewBox="0 0 100 100">
            <polygon
              points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="1"
              opacity="0.4"
            />
          </svg>
        </motion.div>
      ))}

      {/* Pulsing data nodes */}
      {[
        { x: "20%", y: "40%", color: "primary" },
        { x: "75%", y: "25%", color: "cyan-400" },
        { x: "85%", y: "60%", color: "amber-400" },
        { x: "10%", y: "75%", color: "primary" },
        { x: "55%", y: "85%", color: "cyan-400" },
        { x: "40%", y: "15%", color: "amber-400" },
      ].map((node, index) => (
        <motion.div
          key={`node-${index}`}
          className="absolute"
          style={{ left: node.x, top: node.y }}
        >
          <motion.div
            className={`w-2 h-2 rounded-full ${node.color === "primary" ? "bg-primary" : node.color === "cyan-400" ? "bg-cyan-400" : "bg-amber-400"}`}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              delay: index * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className={`absolute inset-0 w-2 h-2 rounded-full ${node.color === "primary" ? "bg-primary" : node.color === "cyan-400" ? "bg-cyan-400" : "bg-amber-400"}`}
            animate={{
              scale: [1, 3, 4],
              opacity: [0.4, 0.1, 0],
            }}
            transition={{
              duration: 2,
              delay: index * 0.3,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        </motion.div>
      ))}

      {/* Orbiting rings */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 rounded-full border border-primary/10" />
        <motion.div
          className="absolute w-3 h-3 bg-primary/60 rounded-full"
          style={{ top: 0, left: "50%", transform: "translateX(-50%)" }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </motion.div>
      
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px]"
        animate={{ rotate: -360 }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 rounded-full border border-cyan-400/10" />
        <motion.div
          className="absolute w-2 h-2 bg-cyan-400/60 rounded-full"
          style={{ top: "50%", right: 0, transform: "translateY(-50%)" }}
          animate={{ scale: [1, 1.5, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
      </motion.div>

      {/* Glowing orbs with trails */}
      <motion.div
        className="absolute w-40 h-40 rounded-full"
        style={{
          left: "5%",
          top: "20%",
          background: "radial-gradient(circle, hsla(var(--primary), 0.15) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-32 h-32 rounded-full"
        style={{
          right: "10%",
          bottom: "30%",
          background: "radial-gradient(circle, rgba(6, 182, 212, 0.12) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{
          x: [0, -80, 0],
          y: [0, -40, 0],
          opacity: [0.2, 0.5, 0.2],
        }}
        transition={{ duration: 12, delay: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-24 h-24 rounded-full"
        style={{
          left: "45%",
          top: "60%",
          background: "radial-gradient(circle, rgba(245, 158, 11, 0.1) 0%, transparent 70%)",
          filter: "blur(25px)",
        }}
        animate={{
          x: [0, 60, 0],
          y: [0, -30, 0],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 10, delay: 1, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
};

export default AnimatedBackground;
