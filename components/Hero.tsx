"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Container from "./Container";
import Button from "./Button";

const Hero = () => {
    const ref = useRef(null);

    return (
        <section ref={ref} className="relative min-h-screen flex items-center overflow-hidden pt-25 pb-14">
            {/* Subtle background image */}
            <div
                className="absolute inset-0 opacity-5 bg-cover bg-center"
                style={{ backgroundImage: "url('/images/inverter.png')" }}
            />

            {/* Container matches header width: max-w-7xl + padding */}
            <Container className="relative z-10 px-4 sm:px-6 lg:px-8 mx-auto">
                <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16 xl:gap-20">
                    {/* Left content – full width on mobile, half on desktop */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="w-full lg:w-1/2 text-center lg:text-left"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-6 mx-auto lg:mx-0">
                            <span className="w-2 h-2 bg-neon rounded-full animate-pulse"></span>
                            <span className="text-sm font-medium">Serving Nigeria Nationwide</span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                            Power That{" "}
                            <span className="bg-linear-to-r from-electric to-neon bg-clip-text text-transparent">
                                Never Quits
                            </span>
                        </h1>

                        <p className="text-base sm:text-lg md:text-xl text-gray-300 mt-4 sm:mt-6 max-w-2xl mx-auto lg:mx-0">
                            Premium inverters, UPS, and solar-compatible backup systems for homes,
                            businesses, hospitals, and schools. Engineered for Nigeria&apos;s energy demands.
                        </p>

                        <div className="flex flex-wrap gap-4 mt-6 sm:mt-8 justify-center lg:justify-start">
                            <a href="#products" className="inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark bg-linear-to-r from-electric to-neon text-dark hover:shadow-[0_0_30px_rgba(0,170,255,0.7)] hover:scale-105">
                                See Products
                            </a>
                            <Button variant="secondary" className="text-base sm:text-lg">
                                Make an Enquiry
                            </Button>
                        </div>

                        <div className="flex items-center gap-6 mt-8 sm:mt-12 text-gray-400 justify-center lg:justify-start">
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div
                                        key={i}
                                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-dark bg-linear-to-br from-electric to-neon"
                                    />
                                ))}
                            </div>
                            <p className="text-xs sm:text-sm">
                                Trusted by homes & businesses across Nigeria
                            </p>
                        </div>
                    </motion.div>

                    {/* Right image – full width on mobile, half on desktop (static, no scroll effect) */}
                    <div className="w-full lg:w-1/2 relative flex justify-center items-center">
                        <div className="relative w-full max-w-md lg:max-w-lg xl:max-w-xl mx-auto aspect-square">
                            {/* Glow effect behind image */}
                            <div className="absolute inset-0 bg-linear-to-r from-electric to-neon rounded-full blur-3xl opacity-30 animate-pulseGlow"></div>

                            {/* Decorative rotating ring */}
                            <motion.div
                                className="absolute inset-0 rounded-full border-2 border-electric/30"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                            />

                            {/* Dotted circle */}
                            <motion.div
                                className="absolute inset-4 rounded-full border border-dashed border-neon/40"
                                animate={{ rotate: -360 }}
                                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                            />

                            {/* Floating particles around image */}
                            {[...Array(6)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute w-2 h-2 bg-electric rounded-full"
                                    style={{
                                        left: `${50 + 45 * Math.cos((i * 60 * Math.PI) / 180)}%`,
                                        top: `${50 + 45 * Math.sin((i * 60 * Math.PI) / 180)}%`,
                                    }}
                                    animate={{
                                        scale: [1, 1.5, 1],
                                        opacity: [0.5, 1, 0.5],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        delay: i * 0.3,
                                    }}
                                />
                            ))}

                            {/* Main inverter image with floating animation */}
                            <motion.div
                                animate={{
                                    y: [0, -15, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="overflow-hidden rounded-2xl not-only:relative w-full h-full z-40"
                            >
                                <Image
                                    src="/images/hero.jpeg"
                                    alt="Premium Inverter"
                                    fill
                                    sizes="(max-width: 768px) 100vw, 50vw"
                                    className="object-contain drop-shadow-2xl"
                                    priority
                                />
                            </motion.div>

                            {/* Additional floating small elements */}
                            <motion.div
                                className="absolute -top-6 -right-6 w-16 h-16 bg-electric/20 rounded-full blur-xl"
                                animate={{
                                    scale: [1, 1.2, 1],
                                    opacity: [0.5, 0.8, 0.5],
                                }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                }}
                            />
                            <motion.div
                                className="absolute -bottom-4 -left-4 w-24 h-24 bg-neon/20 rounded-full blur-xl"
                                animate={{
                                    scale: [1, 1.3, 1],
                                    opacity: [0.3, 0.6, 0.3],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    delay: 1,
                                }}
                            />
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default Hero;