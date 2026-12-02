
interface Props {
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "outline" | "ghost";
}

export const GoldButton = ({ children, onClick, type = "button", variant = "outline" }: Props) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className="group relative px-10 py-4 overflow-hidden border border-gold transition-all duration-500"
    >
      <span className="relative z-10 label-caps text-gold group-hover:text-on-gold transition-colors duration-500 tracking-widest">
        {children}
      </span>
      <div className="absolute inset-0 bg-gold transform translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
    </button>
  );
};