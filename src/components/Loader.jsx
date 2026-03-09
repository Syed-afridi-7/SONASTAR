import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white">
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 1, 0.5]
                }}
                transition={{
                    duration: 2,
                    ease: "easeInOut",
                    repeat: Infinity,
                }}
                className="flex flex-col items-center gap-4"
            >
                <img
                    src="https://www.sonaincubations.com/assets/img/sona-incubation-logo.png"
                    alt="Loading..."
                    className="w-16 h-auto"
                />
            </motion.div>
        </div>
    );
};

export default Loader;
