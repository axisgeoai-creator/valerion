type ButtonProps = {
  children: React.ReactNode;
  variant?: "gold" | "outline";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
};

export default function Button({
  children,
  variant = "gold",
  onClick,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const base =
    "px-8 py-4 rounded-full font-semibold transition duration-300";

  const styles =
    variant === "gold"
      ? "bg-yellow-500 text-black hover:bg-yellow-400 hover:scale-105"
      : "border border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles} ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      }`}
    >
      {children}
    </button>
  );
}