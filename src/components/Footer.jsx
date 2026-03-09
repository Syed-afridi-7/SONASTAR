import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 py-12">
            <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-3">
                    <img src="/logo.png" alt="Sona Incubations" className="h-8 w-auto grayscale opacity-80" onError={(e) => { e.target.style.display = 'none'; }} />
                    <span className="font-serif font-bold text-lg text-gray-900">Sona Incubations</span>
                </div>
                <p className="text-sm text-gray-400 font-sans">
                    &copy; 2026 Sona Incubations. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
