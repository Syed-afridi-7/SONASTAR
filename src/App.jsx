import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import NewsMarquee from './components/Marquee';
import About from './components/About';
import SonaStory from './components/SonaStory';
import Highlights from './components/Highlights';
import Services from './components/Services';
import ThinkSalem from './components/ThinkSalem';
import CoWorking from './components/CoWorking';
import ScrollToTop from './components/ScrollToTop';
import Loader from './components/Loader';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time or wait for resources
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000); // 2 seconds loader

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {!loading && (
        <Layout>
          <Hero />
          <NewsMarquee />
          <About />
          <SonaStory />
          <Highlights />
          <Services />
          <ThinkSalem />
          <CoWorking />
          <ScrollToTop />
        </Layout>
      )}
    </>
  );
}

export default App;
