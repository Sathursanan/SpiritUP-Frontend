const Button = ({ children, onClick, type = "button", variant = "primary", disabled }) => {
  const baseStyle =
    "px-4 py-2 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50";

  const variants = {
    primary: "bg-primary-500 hover:bg-primary-600 text-white",
    secondary: "bg-dark-700 hover:bg-dark-600 text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

export default Button;
