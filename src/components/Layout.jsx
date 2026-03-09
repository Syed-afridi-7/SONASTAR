import React from 'react';
import PillNav from './custom/PillNav';
import ClickSpark from './custom/ClickSpark';
import Footer from './Footer';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen flex flex-col font-sans text-gray-800 bg-gray-50">
            <PillNav />
            <main className="flex-grow relative lg:pl-32">
                <ClickSpark>
                    {children}
                </ClickSpark>
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
