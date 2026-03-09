import React, { useRef } from 'react';
import { motion } from 'framer-motion';

const BentoCard = ({ title, description, icon, className }) => {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const { left, top } = cardRef.current.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;
        cardRef.current.style.setProperty('--mouse-x', `${x}px`);
        cardRef.current.style.setProperty('--mouse-y', `${y}px`);
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            className={`group relative overflow-hidden rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 ${className}`}
            whileHover={{ y: -5 }}
        >
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    background: `radial-gradient(400px circle at var(--mouse-x) var(--mouse-y), rgba(0,0,0,0.03), transparent 40%)`
                }}
            />
            <div className="relative z-10 p-8 h-full flex flex-col">
                <div className="w-12 h-12 rounded-lg bg-gray-50 border border-gray-100 text-primary flex items-center justify-center text-xl mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    {icon}
                </div>
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed font-sans">{description}</p>

                <div className="mt-auto pt-6 flex items-center text-primary font-bold text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Learn more <span className="ml-1">→</span>
                </div>
            </div>
        </motion.div>
    );
};

const MagicBento = ({ items }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)]">
            {items.map((item, index) => (
                <BentoCard
                    key={index}
                    {...item}
                    className={index === 0 || index === 3 ? "md:col-span-2 lg:col-span-1" : ""} // Just an example layout variation
                />
            ))}
        </div>
    );
};

export default MagicBento;
