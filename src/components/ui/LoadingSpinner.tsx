import { motion } from "framer-motion";

export const LoadingSpinner = () => {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      className="w-5 h-5 border-2 border-gold/20 border-t-gold rounded-full"
    />
  );
};