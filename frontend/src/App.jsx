import { LazyMotion, domAnimation } from 'framer-motion';
import YouProvider from './components/you/YouProvider';
import ContactProvider from './components/contact/ContactProvider';
import Viewer3DProvider from './components/viewer3d/Viewer3DProvider';
import Nav from './components/Nav';
import LocalNav from './components/LocalNav';
import Hero from './components/Hero';
import Highlights from './components/Highlights';
import MadeForYou from './components/MadeForYou';
import CloserLook from './components/CloserLook';
import YourDay from './components/YourDay';
import Physiology from './components/Physiology';
import Intelligence from './components/Intelligence';
import Inside from './components/Inside';
import OurPromise from './components/OurPromise';
import Company from './components/Company';
import Team from './components/Team';
import Closing from './components/Closing';
import Footer from './components/Footer';

export default function App() {
  return (
    // `strict` guarantees only the lightweight `m` components are used (smaller bundle).
    <LazyMotion features={domAnimation} strict>
      <YouProvider>
      <ContactProvider>
        <Viewer3DProvider>
          <a href="#main" className="skip-link">
            Skip to content
          </a>
          <Nav />
          <LocalNav />
          <main id="main" tabIndex={-1} className="outline-none">
            <Inside />
            <Hero />
            <MadeForYou />
            {/* <Highlights /> */}
            <CloserLook />
            <YourDay />
            {/* <Physiology />
            <Intelligence /> */}
            <OurPromise />
            <Company />
            <Team />
            <Closing />
          </main>
          <Footer />
        </Viewer3DProvider>
      </ContactProvider>
      </YouProvider>
    </LazyMotion>
  );
}
