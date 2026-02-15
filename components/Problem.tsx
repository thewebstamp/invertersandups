"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import { useInView } from "framer-motion";
import { useRef } from "react";

const Problem = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });

    const problems = [
        {
            title: "Disrupted Work",
            desc: "Lost productivity and missed deadlines.",
            icon: "💼",
        },
        {
            title: "Spoiled Goods",
            desc: "Refrigeration and inventory at risk.",
            icon: "❄️",
        },
        {
            title: "Generator Noise",
            desc: "High fuel costs and constant noise pollution.",
            icon: "🔊",
        },
    ];

    return (
        <section ref={ref} className="relative py-20 md:py-32 overflow-hidden">
            {/* Subtle background grid */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>

            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">
                        The Struggle is{" "}
                        <span className="text-electric">Real</span>
                    </h2>
                    <p className="text-xl text-gray-300 mb-8">
                        Unpredictable power supply shouldn&apos;t hold you back. From Lagos to every corner of Nigeria,
                        we understand your pain — and we have the solution.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-6 mt-16 mx-auto">
                    {problems.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: i * 0.2 }}
                            whileHover={{ y: -5, borderColor: "#00aaff" }}
                            className="group p-8 rounded-2xl bg-dark-card/50 backdrop-blur-md border border-white/5 hover:border-electric/50 transition-all duration-300"
                        >
                            <div className="text-5xl mb-4">{item.icon}</div>
                            <h3 className="text-2xl font-semibold mb-3 bg-linear-to-r from-white to-gray-300 bg-clip-text text-transparent">
                                {item.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                            <div className="mt-4 w-12 h-0.5 bg-linear-to-r from-electric to-neon mx-auto opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default Problem;