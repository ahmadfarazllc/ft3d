import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Animated container for page transitions
export function AnimatedContainer({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ 
        duration: 0.8, 
        ease: [0.25, 0.46, 0.45, 0.94] 
      }}
    >
      {children}
    </motion.div>
  );
}

// Staggered text animation
export function StaggeredText({ text, className = "", delay = 0 }) {
  const words = text.split(' ');
  
  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { 
        staggerChildren: 0.12, 
        delayChildren: delay + 0.04 * i 
      },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => (
        <motion.span
          variants={child}
          key={index}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
}

// Animated button with hover effects
export function AnimatedButton({ 
  children, 
  onClick, 
  variant = "primary", 
  className = "",
  disabled = false 
}) {
  const variants = {
    primary: "gaming-gradient text-white",
    secondary: "border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-black",
    ghost: "text-white hover:text-cyan-400"
  };

  return (
    <motion.button
      className={`px-8 py-4 rounded-full font-bold transition-all duration-300 ${variants[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ 
        scale: 1.05,
        boxShadow: "0 0 30px rgba(0, 255, 255, 0.3)"
      }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ 
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {children}
      </motion.span>
    </motion.button>
  );
}

// Animated navigation menu
export function AnimatedNavigation({ items = [], className = "" }) {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const item = {
    hidden: { y: -20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <motion.nav
      className={`flex space-x-8 ${className}`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {items.map((navItem, index) => (
        <motion.a
          key={navItem}
          href="#"
          className="text-white hover:text-cyan-400 transition-all duration-300 relative group"
          variants={item}
          whileHover={{ y: -2 }}
        >
          {navItem}
          <motion.span
            className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500"
            initial={{ width: 0 }}
            whileHover={{ width: "100%" }}
            transition={{ duration: 0.3 }}
          />
        </motion.a>
      ))}
    </motion.nav>
  );
}

// Animated stats counter
export function AnimatedCounter({ 
  value, 
  suffix = "", 
  duration = 2, 
  className = "" 
}) {
  const [count, setCount] = React.useState(0);
  
  React.useEffect(() => {
    const numericValue = parseInt(value.replace(/[^0-9]/g, ''));
    let startTime = null;
    
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * numericValue));
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [value, duration]);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ 
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
    >
      <motion.span
        key={count}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {count.toLocaleString()}{suffix}
      </motion.span>
    </motion.div>
  );
}

// Animated card component
export function AnimatedCard({ 
  children, 
  className = "", 
  delay = 0,
  hover = true 
}) {
  return (
    <motion.div
      className={`holographic p-6 rounded-lg ${className}`}
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ 
        duration: 0.8,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94]
      }}
      whileHover={hover ? { 
        y: -10,
        rotateX: 5,
        boxShadow: "0 20px 40px rgba(0, 255, 255, 0.2)"
      } : {}}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </motion.div>
  );
}

// Floating elements animation
export function FloatingElement({ 
  children, 
  className = "",
  intensity = 1,
  speed = 1 
}) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [0, -10 * intensity, 0],
        rotateZ: [-1 * intensity, 1 * intensity, -1 * intensity],
      }}
      transition={{
        duration: 4 / speed,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      {children}
    </motion.div>
  );
}

// Particle burst animation
export function ParticleBurst({ trigger, className = "" }) {
  const [particles, setParticles] = React.useState([]);
  
  React.useEffect(() => {
    if (trigger) {
      const newParticles = Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 400 - 200,
        y: Math.random() * 400 - 200,
        scale: Math.random() * 0.5 + 0.5,
        delay: Math.random() * 0.5,
      }));
      setParticles(newParticles);
      
      setTimeout(() => setParticles([]), 2000);
    }
  }, [trigger]);

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <AnimatePresence>
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full"
            initial={{ 
              x: 0, 
              y: 0, 
              scale: 0, 
              opacity: 1 
            }}
            animate={{ 
              x: particle.x, 
              y: particle.y, 
              scale: particle.scale, 
              opacity: 0 
            }}
            exit={{ opacity: 0 }}
            transition={{ 
              duration: 1.5,
              delay: particle.delay,
              ease: "easeOut"
            }}
            style={{
              left: '50%',
              top: '50%',
            }}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

// Loading animation
export function LoadingAnimation({ progress = 0, className = "" }) {
  return (
    <motion.div
      className={`flex flex-col items-center justify-center ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="relative w-32 h-32 mb-6"
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute inset-0 border-4 border-cyan-500/30 rounded-full"></div>
        <motion.div
          className="absolute inset-0 border-4 border-t-cyan-500 border-r-purple-500 border-b-transparent border-l-transparent rounded-full"
          animate={{ rotate: -360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
      
      <motion.div
        className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-4"
        animate={{ opacity: [1, 0.5, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Loading Arena
      </motion.div>
      
      <div className="w-64 h-2 bg-gray-800 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-600"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </div>
      
      <motion.div
        className="text-sm opacity-75 mt-2"
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Initializing 3D Environment... {progress.toFixed(0)}%
      </motion.div>
    </motion.div>
  );
}

// Page transition wrapper
export function PageTransition({ children, className = "" }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        className={className}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -100 }}
        transition={{ 
          duration: 0.6,
          ease: [0.25, 0.46, 0.45, 0.94]
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
