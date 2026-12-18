import React from 'react';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import Navbar from './components/Navbar';
import Banner from './sections/Banner';
import AboutMe from './sections/AboutMe';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import GetInTouch from './sections/GetInTouch';
import SocialMedia from './sections/SocialMedia';

const App = () => {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Navbar />
          <main>
            <Banner />
            <AboutMe />
            <Experience />
            <Projects />
            <GetInTouch />
            <SocialMedia />
          </main>
          <footer className="text-center py-8">
            <p className="text-catppuccin-overlay2 text-sm">
              Built with React + Tailwind &middot; Catppuccin Mocha
            </p>
          </footer>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
};

export default App;
