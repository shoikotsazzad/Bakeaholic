import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Products from './sections/Products';
import Occasions from './sections/Occasions';
import Services from './sections/Services';
import About from './sections/About';
import Reviews from './sections/Reviews';
import Footer from './sections/Footer';
import MenuPage from './pages/MenuPage';
import HashScroller from './components/HashScroller';

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Products />
        <Occasions />
        <Services />
        <About />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <HashScroller />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
