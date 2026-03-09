import React from 'react';
import Marquee from 'react-fast-marquee';

const NewsMarquee = () => {
    return (
        <div className="bg-gray-100 border-b border-gray-200 py-2">
            <div className="container mx-auto flex items-center">
                <div className="bg-primary text-white px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-r mr-4 flex-shrink-0 relative z-10">
                    Latest News
                </div>
                <Marquee gradient={false} speed={50} pauseOnHover={true}>
                    <div className="flex space-x-12 px-4 text-sm font-medium text-gray-700">
                        <a href="https://www.sonaincubations.com/assets/doc/Tender Notice.pdf" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors flex items-center">
                            <span className="w-2 h-2 rounded-full bg-secondary mr-2"></span>
                            Tender notice
                        </a>
                        <a href="https://www.sonaincubations.com/cohort2" className="hover:text-primary transition-colors flex items-center">
                            <span className="w-2 h-2 rounded-full bg-secondary mr-2"></span>
                            SONA INCUBATION FOUNDATION – COHORT-2.0
                        </a>
                        <a href="#" className="hover:text-primary transition-colors flex items-center">
                            <span className="w-2 h-2 rounded-full bg-secondary mr-2"></span>
                            Just ask Hussain on Sales - Read more
                        </a>
                    </div>
                </Marquee>
            </div>
        </div>
    );
};

export default NewsMarquee;
