"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Container from "./Container";

const features = [
    { icon: "📍", title: "Lagos-Based", desc: "Local support you can trust." },
    { icon: "🚚", title: "Nationwide Delivery", desc: "We ship to all 36 states." },
    { icon: "🛡️", title: "2-Year Warranty", desc: "Peace of mind included." },
    { icon: "🔧", title: "Installation Support", desc: "Expert setup available." },
    { icon: "⏱️", title: "Fast Response", desc: "Same-day query resolution." },
    { icon: "💬", title: "24/7 Support", desc: "We're always here." },
];

const WhyChooseUs = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    return (
        <section ref={ref} className="relative py-20 md:py-32 overflow-hidden">
            {/* Background glow orbs */}
            <div className="absolute top-40 left-20 w-96 h-96 bg-electric/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-neon/10 rounded-full blur-3xl"></div>

            <Container>
                {/* Heading with confident tone */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        The <span className="text-electric">Power</span> Advantage
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        Engineered for Nigeria&apos;s toughest conditions. Built to last.
                    </p>
                </motion.div>

                {/* Ultra-modern cards grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.1 + index * 0.1 }}
                            whileHover={{
                                y: -8,
                                transition: { duration: 0.2 }
                            }}
                            className="group relative"
                        >
                            {/* Animated border gradient */}
                            <div className="absolute -inset-0.5 bg-linear-to-r from-electric to-neon rounded-2xl opacity-0 group-hover:opacity-100 blur transition duration-500"></div>

                            {/* Card content with glassmorphism */}
                            <div className="relative p-8 rounded-2xl bg-dark-card/80 backdrop-blur-xl border border-white/10 hover:border-transparent transition-all duration-300 h-full flex flex-col items-center text-center">
                                {/* Icon with glow */}
                                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-semibold mb-2 bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-400 text-base leading-relaxed">
                                    {feature.desc}
                                </p>

                                {/* Subtle decorative line */}
                                <div className="mt-4 w-12 h-0.5 bg-linear-to-r from-electric to-neon rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default WhyChooseUs;