"use client";

import { motion } from "framer-motion";
import Container from "./Container";
import Button from "./Button";

const FinalCTA = () => {
    return (
        <section className="relative py-20 md:py-32 overflow-hidden">
            {/* Background glow */}
            <div className="absolute inset-0 bg-linear-to-r from-electric/20 to-neon/20 blur-3xl"></div>

            <Container className="relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center p-12 rounded-3xl backdrop-blur-md bg-dark-card/50 border border-white/10"
                >
                    <h2 className="text-4xl md:text-6xl font-bold mb-4">
                        Ready to End Power Outages?
                    </h2>
                    <Button variant="primary" className="text-xl px-10 py-4">
                        Contact Us Today
                    </Button>
                    <p className="text-sm text-gray-400 mt-4">
                        ✓ No obligation ✓ Free consultation
                    </p>
                </motion.div>
            </Container>
        </section>
    );
};

export default FinalCTA;