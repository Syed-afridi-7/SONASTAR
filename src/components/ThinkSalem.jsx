import React from 'react';
import ScrollRevealSection from './ScrollRevealSection';

const ThinkSalem = () => {
    return (
        <ScrollRevealSection
            image="https://www.sonaincubations.com/assets/img/think-salem-2.webp"
            reverse={true}
            id="think-salem"
        >
            <div className="mb-6">
                <img src="https://www.sonaincubations.com/assets/img/think-salem-1.webp" alt="Think Salem Logo" className="h-24 w-auto mb-4" />
                <h5 className="text-2xl font-bold text-primary mb-4">SONA Incubation’s Nationwide Startup Conclave – THINK Salem 2025</h5>
                <p className="text-gray-600 mb-8 leading-relaxed text-justify">
                    THINK Salem 2025 is Sona Incubation’s nationwide startup conclave bringing innovators,
                    entrepreneurs, investors, and industry leaders together. The event showcases
                    groundbreaking ideas, networking opportunities, expert sessions, and startup
                    exhibitions, empowering young founders to scale their ventures and drive India’s
                    innovation ecosystem forward. A platform to pitch, learn, and grow.
                </p>

                <div className="text-center md:text-left">
                    <a
                        href="https://www.sonaincubations.com/thinksalem/register-enhanced"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-block bg-primary text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-secondary hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                    >
                        Apply Now
                    </a>
                </div>
            </div>
        </ScrollRevealSection>
    );
};

export default ThinkSalem;
