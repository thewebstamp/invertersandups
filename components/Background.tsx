/* eslint-disable react-hooks/purity */
"use client";

import { motion } from "framer-motion";

const Background = () => {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden">
            {/* Grid lines */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20"></div>

            {/* Floating orbs */}
            <motion.div
                className="absolute top-20 left-10 w-96 h-96 bg-electric rounded-full mix-blend-screen filter blur-3xl opacity-20"
                animate={{
                    x: [0, 100, 0],
                    y: [0, -50, 0],
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />
            <motion.div
                className="absolute bottom-20 right-10 w-120 h-120 bg-neon rounded-full mix-blend-screen filter blur-3xl opacity-20"
                animate={{
                    x: [0, -80, 0],
                    y: [0, 60, 0],
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear",
                }}
            />

            {/* Particles – positioned with percentages (no window dependency) */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                        y: [0, -30, 30, -30],
                        opacity: [0, 1, 0],
                    }}
                    transition={{
                        duration: 5 + Math.random() * 5,
                        repeat: Infinity,
                        delay: Math.random() * 5,
                    }}
                />
            ))}
        </div>
    );
};

export default Background;