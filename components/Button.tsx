import React from "react";
import { motion } from "framer-motion";

interface ButtonProps {
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    variant?: "primary" | "secondary" | "outline";
    className?: string;
}

const WHATSAPP_URL = "https://wa.me/2348092222337";

const Button: React.FC<ButtonProps> = ({
    children,
    href,
    onClick,
    variant = "primary",
    className = "",
}) => {
    const baseStyles =
        "inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark";

    const variants = {
        primary:
            "bg-gradient-to-r from-electric to-neon text-dark hover:shadow-[0_0_30px_rgba(0,170,255,0.7)] hover:scale-105",
        secondary:
            "bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 hover:border-electric",
        outline:
            "border border-electric text-electric hover:bg-electric/10 hover:shadow-[0_0_20px_rgba(0,170,255,0.5)]",
    };

    const handleClick = () => {
        if (href) window.open(href, "_blank");
        if (onClick) onClick();
    };

    return (
        <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href={href || WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleClick}
            className={`${baseStyles} ${variants[variant]} ${className}`}
        >
            {children}
        </motion.a>
    );
};

export default Button;