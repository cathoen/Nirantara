const Button = ({
    children,
    onClick,
    type = "button",
    className = "",
    icon: Icon,
    iconPosition = "left",
    ...props
}) => {
    return (
        <button
            type={type}
            className={`
                flex items-center justify-center gap-3 rounded-lg px-6 py-2.5
                text-xs sm:text-sm lg:text-base leading-normal cursor-pointer  
                transition duration-200 ease-in-out hover:opacity-90
                ${className}
            `}
            onClick={onClick}
            {...props}
        >
            {Icon && iconPosition === "left" && <Icon size={16} />}
            <span>{children}</span>
            {Icon && iconPosition === "right" && <Icon size={16} />}
        </button>
    );
};

export default Button;
