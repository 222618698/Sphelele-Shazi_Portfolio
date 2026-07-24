import Hero from "./components/Hero";
import OrderOfService from "./components/OrderOfService";
import About from "./components/About";
import Music from "./components/Music";
import UpcomingEvent from "./components/UpcomingEvent";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import StickyHeader from "./components/StickyHeader";

function App() {
  return (
    <div className="font-body">
      <StickyHeader />
      <Hero />
      <OrderOfService />
      <About />
      <Music />
      <UpcomingEvent />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
