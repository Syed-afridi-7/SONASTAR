import React from 'react';
import ChromaGrid from './custom/ChromaGrid';
import { motion } from 'framer-motion';

const Highlights = () => {
    const highlights = [
        {
            title: "Recognized by DST",
            desc: "Officially supported by the Department of Science & Technology, Govt of India.",
            gradient: "from-blue-600 to-indigo-700",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-14 h-14 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                </svg>
            ),
            badge: "DST · Govt. of India",
        },
        {
            title: "MSME Host Institute",
            desc: "Selected as a Host Institute for Business Incubation by MSME.",
            gradient: "from-orange-500 to-red-600",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-14 h-14 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                </svg>
            ),
            badge: "MSME · Host Institute",
        },
        {
            title: "NIDHI-PRAYAS Centre",
            desc: "Grant support for prototyping and proof-of-concept development.",
            gradient: "from-emerald-500 to-teal-700",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-14 h-14 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.08m.75-.08a44.108 44.108 0 016.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.08m-4.5 16.896v-.875a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 000 4.5h.75M9.75 20h4.5m0 0v-.875a2.25 2.25 0 012.25-2.25h.375a2.25 2.25 0 000-4.5h-.375" />
                </svg>
            ),
            badge: "NIDHI · DST Scheme",
        },
        {
            title: "SISFS Executing Agency",
            desc: "Implementing the Startup India Seed Fund Scheme for early-stage startups.",
            gradient: "from-violet-600 to-purple-800",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-14 h-14 text-white/90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                </svg>
            ),
            badge: "Startup India · SISFS",
        }
    ];

    return (
        <section id="highlights" className="relative py-32 bg-gray-50 scroll-mt-20 overflow-hidden">
            <ChromaGrid />

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    className="mb-20"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">Key Highlights</h2>
                    <p className="text-xl text-gray-500 max-w-2xl font-light font-sans">
                        Our ecosystem is backed by national bodies and prestigious accreditations.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {highlights.map((item, index) => (
                        <motion.div
                            key={index}
                            className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                        >
                            <div className={`h-48 bg-gradient-to-br ${item.gradient} flex flex-col items-center justify-center gap-3 relative overflow-hidden`}>
                                {/* Decorative circles */}
                                <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10" />
                                <div className="absolute -bottom-8 -left-8 w-36 h-36 rounded-full bg-white/10" />
                                {item.icon}
                                <span className="text-white/80 text-xs font-semibold tracking-widest uppercase">{item.badge}</span>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-3 font-serif">{item.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed font-sans">{item.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Highlights;
