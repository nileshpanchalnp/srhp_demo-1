import { motion } from "framer-motion";

interface Props {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export const SectionHeading = ({ title, subtitle, align = "left" }: Props) => {
  return (
    <div className={`mb-16 ${align === "center" ? "text-center" : "text-left"}`}>
      {subtitle && (
        <motion.span 
          initial={{ opacity: 0, x: -10 }}
          whileInView={{ opacity: 1, x: 0 }}
          className="label-caps text-gold tracking-[0.4em] text-sm block mb-2"
        >
          {subtitle.toUpperCase()}
        </motion.span>
      )}
      <div className={`flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}>
        {align === "left" && <div className="w-12 h-[1px] bg-gold" />}
        <h2 className="heading-serif text-5xl md:text-7xl text-fg">{title}</h2>
      </div>
    </div>
  );
};