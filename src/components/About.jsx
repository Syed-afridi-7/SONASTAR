import React from 'react';
import ScrollRevealSection from './ScrollRevealSection';

const About = () => {
    return (
        <ScrollRevealSection
            image="https://www.sonaincubations.com/assets/img/about-sif-sona.webp"
            reverse={false}
            id="about"
        >
            <div className="mb-6">
                <span className="text-secondary font-bold uppercase tracking-wider text-sm">Who We Are</span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-4">
                    About Sona Incubation Foundation (SIF)
                </h2>
                <div className="w-20 h-1 bg-primary rounded"></div>
            </div>

            <p className="text-gray-600 leading-relaxed text-lg mb-6 text-justify">
                Sona Incubation Foundation (SIF) has been established as a section 8 company non-profit organization.
                SIF will act as a "One-Stop Shop – Business Incubator" for innovators and start-ups.
                SIF encourages and facilitates an entrepreneurial and innovative eco-system for all the stakeholders,
                including the innovators, student community, faculty, and society at large.
            </p>

            <a href="https://www.sonaincubations.com/about" className="inline-flex items-center text-primary font-semibold hover:text-secondary transition-colors group">
                Read more
                <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
            </a>
        </ScrollRevealSection>
    );
};

export default About;
