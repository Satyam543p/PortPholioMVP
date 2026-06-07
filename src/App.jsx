import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Portfolio from './sections/Portfolio';
import Services from './sections/Services';
import Contact from './sections/Contact';

/**
 * Root application component — renders the persistent NavBar,
 * all page sections in sequence, and the Footer.
 * @returns {JSX.Element}
 */
function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Portfolio />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
