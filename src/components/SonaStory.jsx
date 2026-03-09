import React from 'react';
import ScrollRevealSection from './ScrollRevealSection';

const SonaStory = () => {
    return (
        <section id="sona-story" className="scroll-mt-20">
            <ScrollRevealSection
                image="https://www.sonatech.ac.in/images/Book-3.webp"
                reverse={true}
                id="sona-story"
            >
                <h3 className="text-3xl font-bold text-gray-900 mb-4">The Sona Story</h3>
                <p className="text-xl text-primary font-medium mb-6">The Textile to Tech Journey of Chettiar Industrialist C.Valliappa</p>
                <p className="text-gray-600 mb-8 leading-relaxed">
                    Discover the inspiring journey of how a textile legacy transformed into a technological powerhouse, shaping the future of education and innovation in Salem.
                </p>
                <a
                    href="https://www.sonatech.ac.in/about-sona/the-sona-story.php"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block bg-white text-primary border-2 border-primary font-semibold py-2 px-6 rounded-full hover:bg-primary hover:text-white transition-all duration-300"
                >
                    Read More
                </a>
            </ScrollRevealSection>
        </section>
    );
};

export default SonaStory;
