import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const CircularGallery = ({ items }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const nextSlide = () => setActiveIndex((prev) => (prev + 1) % items.length);
    const prevSlide = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length);

    return (
        <div className="relative w-full h-[500px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl">
            <div className="absolute inset-x-0 top-0 h-1/2 " />

            <div className="relative w-full max-w-4xl h-[400px] flex items-center justify-center perspective-1000">
                <AnimatePresence mode='popLayout'>
                    {items.map((item, index) => {
                        // Calculate position relative to active index
                        // We show 3 items: prev, active, next
                        // But we need to handle wrapping indices

                        let offset = (index - activeIndex);
                        if (offset < -Math.floor(items.length / 2)) offset += items.length;
                        if (offset > Math.floor(items.length / 2)) offset -= items.length;

                        // Only render items within -1 to 1 range (active + immediate neighbors)
                        // Expanded to -2 to 2 for smoother appearance if needed, but keeping it simple for "Circular" feel
                        if (Math.abs(offset) > 1) return null;

                        const isActive = offset === 0;

                        return (
                            <motion.div
                                key={index}
                                layout
                                initial={{ opacity: 0, scale: 0.8, x: offset * 100 }}
                                animate={{
                                    opacity: isActive ? 1 : 0.5,
                                    scale: isActive ? 1.1 : 0.8,
                                    x: offset * 250, // spread
                                    zIndex: isActive ? 10 : 0,
                                    rotateY: offset * -15 // 3D rotation effect
                                }}
                                exit={{ opacity: 0, scale: 0.5 }}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                className="absolute w-[280px] md:w-[350px] aspect-[4/5] bg-white rounded-2xl shadow-2xl overflow-hidden cursor-pointer"
                                onClick={() => setActiveIndex(index)}
                            >
                                <img src={item.image} alt={item.title} className="w-full h-3/4 object-cover" />
                                <div className="p-4 h-1/4 flex flex-col justify-center">
                                    <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                                    <p className="text-secondary text-sm font-medium">{item.category}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="absolute bottom-8 flex gap-4">
                <button onClick={prevSlide} className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-primary hover:text-white transition-all text-xl font-bold">←</button>
                <button onClick={nextSlide} className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-primary hover:text-white transition-all text-xl font-bold">→</button>
            </div>
        </div>
    );
};

export default CircularGallery;
