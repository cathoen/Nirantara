const Badge = ({
  icon: Icon,
  children,
  className = "",
}) => {
  return (
    <div
      className={`flex items-center gap-2 px-4 py-2 rounded-lg border text-xs sm:text-sm ${className}`}
    >
      {Icon && <Icon size={18} />}
      <span>{children}</span>
    </div>
  );
};

export default Badge;