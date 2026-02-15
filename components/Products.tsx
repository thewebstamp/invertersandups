"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Container from "./Container";
import Button from "./Button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const products = [
    { name: "Pure Sine Wave Inverter 3kVA", image: "/images/m1.jpeg" },
    { name: "Pure Sine Wave Inverter 5kVA", image: "/images/m2.jpeg" },
    { name: "UPS 2kVA Online", image: "/images/m3.jpeg" },
    { name: "UPS 6kVA Modular", image: "/images/m4.jpeg" },
    { name: "Deep-Cycle Battery 200Ah", image: "/images/m5.jpeg" },
    { name: "Lithium Battery 5kWh", image: "/images/m6.jpeg" },
    { name: "Solar Hybrid Inverter 8kVA", image: "/images/m7.jpeg" },
];

const Products = () => {
    const sectionRef = useRef(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const [showLeftArrow, setShowLeftArrow] = useState(false);
    const [showRightArrow, setShowRightArrow] = useState(true);
    const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

    // Check scroll position to show/hide arrows
    const updateArrows = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setShowLeftArrow(scrollLeft > 0);
            setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 5); // small threshold
        }
    };

    useEffect(() => {
        const scrollElement = scrollRef.current;
        if (scrollElement) {
            updateArrows();
            scrollElement.addEventListener("scroll", updateArrows);
            // Also check on resize
            window.addEventListener("resize", updateArrows);
            return () => {
                scrollElement.removeEventListener("scroll", updateArrows);
                window.removeEventListener("resize", updateArrows);
            };
        }
    }, []);

    // Scroll by a certain amount
    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const scrollAmount = direction === "left" ? -300 : 300;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
        }
    };

    return (
        <section ref={sectionRef} id="products" className="py-20 md:py-32 bg-dark/50 overflow-hidden">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto mb-12"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-4">
                        Some of <span className="text-neon">Our Products</span>
                    </h2>
                    <p className="text-xl text-gray-300">
                        We supply Nigeria&apos;s best backup power solutions at unbeatable prices.
                        From inverters to batteries — we&apos;ve got you covered.
                    </p>
                </motion.div>

                {/* Carousel with navigation arrows */}
                <div className="relative">
                    {/* Left Arrow */}
                    {showLeftArrow && (
                        <button
                            onClick={() => scroll("left")}
                            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-dark/80 backdrop-blur-md text-white p-3 rounded-full border border-white/10 hover:border-electric transition-colors"
                            aria-label="Previous products"
                        >
                            <ChevronLeft size={24} />
                        </button>
                    )}

                    {/* Right Arrow */}
                    {showRightArrow && (
                        <button
                            onClick={() => scroll("right")}
                            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-dark/80 backdrop-blur-md text-white p-3 rounded-full border border-white/10 hover:border-electric transition-colors"
                            aria-label="Next products"
                        >
                            <ChevronRight size={24} />
                        </button>
                    )}

                    {/* Gradient masks for scroll hint (optional on mobile) */}
                    <div className="absolute left-0 top-0 bottom-0 w-12 bg-linear-to-r from-dark to-transparent z-10 pointer-events-none md:hidden" />
                    <div className="absolute right-0 top-0 bottom-0 w-12 bg-linear-to-l from-dark to-transparent z-10 pointer-events-none md:hidden" />

                    {/* Scrollable container – native scrolling */}
                    <div
                        ref={scrollRef}
                        className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                        {products.map((product, index) => (
                            <motion.div
                                key={product.name}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ y: -5 }}
                                className="group relative shrink-0 w-72 md:w-80"
                            >
                                {/* Card with glassmorphism - minimal padding */}
                                <div className="relative p-2 rounded-xl bg-dark-card/80 backdrop-blur-md border border-white/10 hover:border-electric/50 transition-all duration-300 h-full flex flex-col items-center">
                                    {/* Product image - takes most of the space */}
                                    <div className="relative w-full aspect-square rounded-lg overflow-hidden">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    </div>
                                    {/* Subtle glow on hover */}
                                    <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                        <div className="absolute inset-0 bg-linear-to-t from-electric/20 to-transparent rounded-xl" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA Button below products */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 }}
                    className="flex justify-center mt-12"
                >
                    <Button variant="primary" className="text-lg px-8 py-4">
                        Make an Enquiry
                    </Button>
                </motion.div>
            </Container>
        </section>
    );
};

export default Products;