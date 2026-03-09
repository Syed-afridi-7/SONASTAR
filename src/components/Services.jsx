import React from 'react';
import ScrollRevealSection from './ScrollRevealSection';
import MagicBento from './custom/MagicBento';
import {
    FaNetworkWired,
    FaHandshake,
    FaSearchDollar,
    FaMoneyBillWave,
    FaRocket,
    FaUserTie,
    FaBullhorn,
    FaChalkboardTeacher,
    FaUsers,
    FaLaptop
} from 'react-icons/fa';

const Services = () => {
    const services = [
        {
            title: "Angel Network Connects",
            icon: <FaNetworkWired />,
            description: "Direct access to a robust network of angel investors ready to fund promising early-stage ventures."
        },
        {
            title: "Co-Incubation Model",
            icon: <FaHandshake />,
            description: "Collaborative incubation programs partnering with leading institutions to maximize resource sharing."
        },
        {
            title: "Due Diligence Support",
            icon: <FaSearchDollar />,
            description: "Expert financial and legal vetting to prepare your startup for rigorous investor scrutiny."
        },
        {
            title: "Funding Options",
            icon: <FaMoneyBillWave />,
            description: "Diverse capital acquisition pathways including grants, seed funding, and equity investments."
        },
        {
            title: "Go To Market",
            icon: <FaRocket />,
            description: "Strategic planning and execution support to launch your product successfully and capture market share."
        },
        {
            title: "Investors Connect",
            icon: <FaUserTie />,
            description: "Facilitated introductions and pitch opportunities with high-net-worth individuals and VCs."
        },
        {
            title: "Marketing Support",
            icon: <FaBullhorn />,
            description: "Comprehensive branding, digital marketing, and PR strategies to amplify your visibility."
        },
        {
            title: "Mentor Connect",
            icon: <FaChalkboardTeacher />,
            description: "Guidance from seasoned industry veterans and successful entrepreneurs to navigate challenges."
        },
        {
            title: "Networking",
            icon: <FaUsers />,
            description: "Events and platforms to connect with peers, industry leaders, and potential partners."
        },
        {
            title: "Virtual Incubation",
            icon: <FaLaptop />,
            description: "Remote support services allowing you to access Sona's resources from anywhere in the world."
        },
    ];

    return (
        <ScrollRevealSection
            image="https://www.sonaincubations.com/assets/img/sona-incubation-services.gif"
            reverse={false}
            id="services"
        >
            <div className="mb-12">
                <h2 className="text-4xl font-serif font-bold text-gray-900 mb-6">Our Services</h2>
                <p className="text-xl text-gray-500 font-light font-sans max-w-2xl">
                    We offer a comprehensive range of services to support startups at every stage of their journey.
                </p>
            </div>
            <MagicBento items={services} />
        </ScrollRevealSection>
    );
};

export default Services;
