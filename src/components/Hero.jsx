import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

const Hero = () => {
    return (
        <div id="home" className="relative min-h-screen flex items-center bg-white overflow-hidden pt-20">
            <div className="container mx-auto px-6 lg:px-12 z-10">
                <div className="max-w-4xl">
                    <motion.h1
                        className="text-5xl md:text-7xl font-serif font-bold text-gray-900 leading-tight mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        We help founders build <br />
                        <span className="text-gray-500 italic">iconic companies.</span>
                    </motion.h1>

                    <motion.p
                        className="text-xl md:text-2xl text-gray-600 font-sans font-light leading-relaxed max-w-2xl mb-10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                    >
                        Sona Incubations is the premier launchpad for student innovators and early-stage startups in Salem. We provide capital, mentorship, and a world-class network.
                    </motion.p>

                    <motion.div
                        className="flex flex-wrap gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                    >
                        <a
                            href="#apply"
                            className="bg-primary text-white text-lg font-bold px-8 py-4 rounded-full hover:bg-black transition-all shadow-lg hover:shadow-xl flex items-center gap-2 group"
                        >
                            Apply for Funding
                            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#about"
                            className="bg-gray-100 text-gray-900 text-lg font-medium px-8 py-4 rounded-full hover:bg-gray-200 transition-all flex items-center gap-2"
                        >
                            Learn More
                        </a>
                    </motion.div>
                </div>
            </div>

            {/* Abstract Background Element - Subtle */}
            <div className="absolute right-0 top-0 w-1/3 h-full bg-gray-50/50 skew-x-12 transform origin-top-right -z-0 pointer-events-none" />
        </div>
    );
};

export default Hero;
