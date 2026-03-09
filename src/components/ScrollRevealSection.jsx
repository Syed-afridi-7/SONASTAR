import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const ScrollRevealSection = ({ children, image, reverse = false, id }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };

        // Initial check
        checkMobile();

        // Listener
        window.addEventListener('resize', checkMobile);

        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    const slideInLeft = {
        hidden: { x: -50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    const slideInRight = {
        hidden: { x: 50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: { duration: 0.8, ease: "easeOut" }
        }
    };

    const fadeUp = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    // Determine variants based on mobile state
    // On Mobile: Both Text and Image use Fade Up
    // On Desktop: Text/Image use slides based on 'reverse' prop

    const textVariant = isMobile ? fadeUp : (reverse ? slideInRight : slideInLeft);
    const imageVariant = isMobile ? fadeUp : (reverse ? slideInLeft : slideInRight);

    return (
        <section id={id} className="min-h-screen flex items-center py-24 bg-white scroll-mt-20">
            <div className="container mx-auto px-6 lg:px-12">
                <div className={`flex flex-col lg:flex-row items-center gap-16 lg:gap-24 ${reverse ? 'lg:flex-row-reverse' : ''}`}>

                    {/* Text Content */}
                    <motion.div
                        className="flex-1 space-y-8"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        viewport={{ once: true, margin: "-100px" }}
                    >
                        <div className="prose prose-lg prose-headings:font-serif prose-headings:font-bold prose-p:font-sans prose-p:text-gray-600 max-w-none">
                            {children}
                        </div>
                    </motion.div>

                    {/* Image Content */}
                    <motion.div
                        className="flex-1 w-full"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-gray-100">
                            <img
                                src={image}
                                alt="Section Visual"
                                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default ScrollRevealSection;
