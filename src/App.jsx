import React, { Suspense, lazy } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';

// Lazy loading components
// Note: Lazy loading might cause layout shifts in a single page scroll, 
// but we'll keep it for performance, or we could import directly if strictly needed.
// For smooth scrolling, immediate imports are often better, 
// but let's stick to lazy with a good fallback to avoid massive bundle size on init.
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Resume = lazy(() => import('./pages/Resume'));
const Projects = lazy(() => import('./pages/Projects'));
const Contact = lazy(() => import('./pages/Contact'));

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-primary text-dark-text overflow-x-hidden font-sans selection:bg-accent selection:text-white">
      <Header />
      <main className="flex-grow">
        <Suspense fallback={
          <div className="flex items-center justify-center min-h-screen">
            <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
          </div>
        }>
          <section id="home">
            <Home />
          </section>
          <section id="about">
            <About />
          </section>

          <section id="resume">
            <Resume />
          </section>

          <section id="projects">
            <Projects />
          </section>
          <section id="contact">
            <Contact />
          </section>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default App;
