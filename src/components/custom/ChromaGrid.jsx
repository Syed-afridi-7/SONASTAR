import React from 'react';

const ChromaGrid = ({ children }) => {
    return (
        <div className="relative w-full overflow-hidden bg-gray-50">
            {/* Grid Background */}
            <div
                className="absolute inset-0 z-0 pointer-events-none"
                style={{
                    backgroundImage: `linear-gradient(#e5e7eb 1px, transparent 1px), linear-gradient(to right, #e5e7eb 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    opacity: 0.3
                }}
            />

            {/* Chromatic / Gradient Blobs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3" />

            <div className="relative z-10 w-full">
                {children}
            </div>
        </div>
    );
};

export default ChromaGrid;
