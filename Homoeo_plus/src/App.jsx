import { useState, useRef, useEffect } from 'react';
import Navbar_abc from './main_nav';
import StackParallax from './ABOUT_INTRO';
import TestMeorials from './components/TestMeorials';
import Benefits from './components/benefits';
import MeetTeam from './components/meet_the_team';
import Services from './components/services';
import ContactSection from './components/contect_us';
import Footer from './components/fotter';

function App() {
  const navRef = useRef(null);
  const [navHeight, setNavHeight] = useState(0);

  useEffect(() => {
    if (navRef.current) {
      setNavHeight(navRef.current.offsetHeight);
    }

    // Optional: resize pe bhi adjust kar do
    const handleResize = () => {
      if (navRef.current) setNavHeight(navRef.current.offsetHeight);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <Navbar_abc ro={navRef} />

      {/* Spacer div */}
      <div style={{ height: navHeight }}></div>

      <StackParallax />
      <Services />
      <Benefits />
      <MeetTeam />
      <TestMeorials />
      <ContactSection />
      <Footer />
    </>
  );
}

export default App;