
import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';


// Components
import { Navbar, Hero, Contact } from './Components/Modern';
import './Components/polish.css';
import './Components/responsive.css';
import './Components/theme.css';
import Title from './Components/Title/Title';
import { About, Services, Projects } from './Components/Sections';
import { Testimonials, Footer } from './Components/Closing';
import Videoplayer from './Components/Videoplayer/Videoplayer';
import Team from './Components/Team/Team';
import { Intro, TeamBanner } from './Components/Intro';
import JoinCommunity from './Components/Joincommunity/Joincommunity';
import Welcomepopup from './Components/Welcomepopup/Welcomepopup';
import BottomRightpopup from './Components/BottomRightpopup/BottomRightpopup';
import Chatboat from './Components/Chatboat/Chatboat';
import Offerser from './Components/Offerser/Offerser';
import Loader from './Components/Loader/Loader';
import Flipimage from './Components/Flipimage/Showcase';
import Flipcont from './Components/Flipcont/Flipcont';
import TextImageSection from './Components/TextImageSection/TextImageSection';
import Moreinfo from './Components/Moreinfo/Moreinfo';
import Construction1 from './Components/Construction1/Construction1';


// Service pages load only when visited
const Interior = lazy(() => import('./Pages/Interior'));
const Exterior = lazy(() => import('./Pages/Exterior'));
const Construction = lazy(() => import('./Pages/Construction'));

const AppContent = () => {
  const location = useLocation();
  const [playState, setPlayState] = useState(false);

  // Start each new page at the top instead of keeping the old scroll position
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  // List of routes that should NOT show Navbar
  const hideNavbarRoutes = ['/interior', '/exterior', '/construction'];

  return (
    <>
      {!hideNavbarRoutes.includes(location.pathname) && <Navbar />}

      <Suspense fallback={<p role="status" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#16181c', color: '#e6c65c', fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 32 }}>Loading…</p>}>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <div className="container">
                <Intro />
                {/* Counter hidden until real figures are available */}
                <About setPlayState={setPlayState} />
                <TeamBanner />
                <Moreinfo />
                <Services />
                <Construction1 />
                <TextImageSection />
                <br />
                <Offerser />
                <Flipimage />
                <Flipcont />
                <JoinCommunity />
                <Title subTitle="" title={<span style={{ color: '#2a6265' }}>GALLERY</span>} />
                <Projects />
                <header className="th-head">
                  <span>About</span>
                  <h2>Who you’ll work with.</h2>
                  <p>Meet your founder.</p>
                </header>
                <Team />
                <Testimonials />
                <Title subTitle="" title={<span style={{ color: '#2a6265' }}>CONTACT US</span>} />
                <Contact />
                <Footer />
              </div>
              <Videoplayer playState={playState} setPlayState={setPlayState} />
              <Welcomepopup />
              <BottomRightpopup />
              <Chatboat />
              <Loader />
            </>
          }
        />

        <Route path="/interior" element={<Interior />} />
        <Route path="/exterior" element={<Exterior />} />
        <Route path="/construction" element={<Construction />} />
      </Routes>
      </Suspense>
    </>
  );
};

const App = () => (
  <Router>
    <AppContent />
  </Router>
);

export default App;
