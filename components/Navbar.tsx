"use client";
import { FaWhatsapp } from 'react-icons/fa';

import { motion } from "framer-motion";
import Button from "./Button";

const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-dark/50 border-b border-white/10"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-10 py-3 lg:py-4 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <span className="text-[21px] lg:text-[26px] font-bold bg-linear-to-r from-electric to-neon bg-clip-text text-transparent uppercase tracking-wide">
                        INVERTERS & UPS
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <Button 
                        variant="outline" 
                        className="inline-flex items-center justify-center w-10 h-10 md:w-auto md:px-6 md:py-3 md:h-auto"
                    >
                        <span className="md:hidden"><FaWhatsapp size={20} /></span>
                        <span className="hidden md:inline">WhatsApp</span>
                    </Button>
                </div>
            </div>
        </motion.nav>
    );
};

export default Navbar;