import { motion } from "framer-motion";

export const ScrollIndicator = () => {
  return (
    <div className="flex flex-col items-center gap-3">
      <span className="label-caps text-[10px] text-muted tracking-[0.3em] uppercase vertical-text">
        Scroll
      </span>
      <div className="w-[1px] h-20 bg-line relative overflow-hidden">
        <motion.div
          animate={{ 
            y: ["-100%", "100%"] 
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2, 
            ease: "easeInOut" 
          }}
          className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-gold to-transparent"
        />
      </div>
    </div>
  );
};